from flask import Flask, request, jsonify
from flask_migrate import Migrate
from flask_jwt_extended import JWTManager, jwt_required, create_access_token, get_jwt_identity, get_jwt
from flask_bcrypt import Bcrypt
from datetime import timedelta
from datetime import datetime
from flask_cors import CORS
from models import db,User,Event,Payment,Ticket,Review,WishListAndNotification,BookedEvents,BookedTicket
from flask_mail import Mail, Message
import os
from dotenv import load_dotenv
from itsdangerous import URLSafeTimedSerializer, SignatureExpired, BadSignature
from sqlalchemy.orm import joinedload
import qrcode
from io import BytesIO
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader
from sqlalchemy import func





load_dotenv()

app = Flask(__name__)
BASE_DIR = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get(
    'DATABASE_URL',
    f"sqlite:///{os.path.join(BASE_DIR, 'app.db')}"
)
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'dev-secret-key-change-me')
app.config["JWT_SECRET_KEY"] = os.environ.get('JWT_SECRET_KEY', 'dev-jwt-secret-change-me')
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(hours=12)
app.config['DEBUG'] = True
app.config['ENV'] = 'development'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

with app.app_context():
    # serializer for generating secure tokens
    s = URLSafeTimedSerializer(app.config['SECRET_KEY'])



#mail server
app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = os.environ.get('MAIL_USERNAME')
app.config['MAIL_PASSWORD'] = os.environ.get("MAIL_PASSWORD") 
app.config['MAIL_DEFAULT_SENDER'] = 'phaminuswendy@gmail.com'
app.config['FRONTEND_URL'] = os.environ.get('FRONTEND_URL', 'http://127.0.0.1:5173')

mail = Mail(app)

# mpesa settings
# consumer_key

# Initialize extensions
db.init_app(app)
migrate = Migrate(app, db)
jwt = JWTManager(app)
bcrypt = Bcrypt(app)
CORS(app)

@app.route('/')
def index():
    return "Welcome to Evently API!"

# USER CRUD
# register user
@app.route('/register', methods=['POST'])
def register_user():
    data = request.get_json()
    email = request.json.get("email", None)
    email_exists = User.query.filter_by(email=email).first()
    if email_exists:
        return jsonify({"error": "Email already exists"}), 400

    new_user = User(
        firstname=request.json.get("firstname", None),
        lastname=request.json.get("lastname", None),
        email=request.json.get("email", None),
        password=bcrypt.generate_password_hash(request.json.get("password", None)). decode('utf-8')
    )
    db.session.add(new_user)
    db.session.commit()
    return jsonify({"success": "User created successfully"}), 201


# log in
@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()

    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({"error": "Missing email or password"}), 400

    user = User.query.filter_by(email=email).first()

    if user and bcrypt.check_password_hash(user.password, password):
        access_token = create_access_token(identity=user.id)
        return jsonify(access_token=access_token), 200
    else:
        return jsonify({"error": "Invalid email or password"}), 401

# Function to send password reset email
def send_email(to_email, reset_url):
    subject = "Password Reset Request"
    content = f"""
    Hello from Evently!,

    You have requested to reset your password. Please click on the following link to reset your password:

    {reset_url}

    If you did not request this, please ignore this email and your password will remain unchanged.

    Best regards,
    Evently 
    """
    
    msg = Message(subject=subject,
                  recipients=[to_email],
                  body=content)
    
    try:
        print(f"Attempting to send email to {to_email}")
        if not app.config['MAIL_USERNAME'] or not app.config['MAIL_PASSWORD']:
            print("Skipping email send because mail credentials are not configured.")
            return False
        mail.send(msg)
        print(f"Email sent successfully to {to_email}.")
    except Exception as e:
        print(f"Failed to send email: {str(e)}")
        print(f"Error type: {type(e).__name__}")
        print(f"MAIL_USERNAME: {app.config['MAIL_USERNAME']}")
        print(f"MAIL_PASSWORD set: {'Yes' if app.config['MAIL_PASSWORD'] else 'No'}")
        raise

    return True

# reset password
@app.route('/request-reset-password', methods=['POST'])
def request_reset_password():
    data = request.get_json()
    email = data.get('email')
    frontend_url = app.config['FRONTEND_URL']
    user = User.query.filter_by(email=email).first()

    if not user:
        return jsonify({"message": "If a user with this email exists, a password reset link has been sent."}), 200

    token = s.dumps(email, salt='password-reset-salt') 

    # setting reset URL to use frontend URL
    reset_url = f"{frontend_url}/reset_password/{token}"

    try:
        send_email(user.email, reset_url)
        return jsonify({"message": "If a user with this email exists, a password reset link has been sent."}), 200
    except Exception as e:
        print(f"Error sending email: {str(e)}")
        return jsonify({"message": "An error occurred while processing your request."}), 500

# reset password token
@app.route('/reset_password/<token>', methods=['POST'])
def reset_password(token):
    print("Received token:", token)
    try:
        email = s.loads(token, salt='password-reset-salt', max_age=3600)
        print("Token is valid, email:", email)
    except SignatureExpired:
        print("Token has expired")
        return jsonify({"error": "The reset link has expired"}), 401
    except BadSignature:
        print("Token is invalid")
        return jsonify({"error": "The reset link is invalid"}), 401

    data = request.get_json()
    new_password = data.get('new_password') 

    if not new_password:
        print("New password not provided")
        return jsonify({"error": "New password is required"}), 400

    user = User.query.filter_by(email=email).first()
    if not user:
        print("User not found for email:", email)
        return jsonify({"error": "User with this email does not exist"}), 404

    # Hash new password
    hashed_password = bcrypt.generate_password_hash(new_password).decode('utf-8')
    print("Hashed password:", hashed_password)
    user.password = hashed_password

    try:
        db.session.commit()
        print("Password updated successfully for user:", user)
        return jsonify({"message": "Password has been reset successfully"}), 200
    except Exception as e:
        db.session.rollback()
        print("Error updating password:", e)
        return jsonify({"error": "An error occurred while updating the password"}), 500


# current user
@app.route("/current_user", methods=["GET"])
@jwt_required()
def current_user():
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    if user is None:
        return jsonify({"error": "User not found"}), 404

    return jsonify(user.to_dict()), 200

# update profile
@app.route('/users/<int:user_id>', methods=['PUT'])
@jwt_required()
def update_user(user_id):
    # Ensure the current user has permission to update this user
    current_user_id = get_jwt_identity()
    if current_user_id != user_id:
        return jsonify({"error": "Unauthorized"}), 403

    user = User.query.get(user_id)
    if user is None:
        return jsonify({"error": "User not found"}), 404

    data = request.get_json()
    if 'firstname' in data:
        user.firstname = data['firstname']
    if 'lastname' in data:
        user.lastname = data['lastname']
    if 'email' in data:
        user.email = data['email']
    if 'password' in data:
        user.password = bcrypt.generate_password_hash(data['password']).decode('utf-8')
   
    
    db.session.commit()
    return jsonify({"success": "User updated successfully"}), 200

# Logout
BLACKLIST = set()
@jwt.token_in_blocklist_loader
def check_if_token_in_blocklist(jwt_header, decrypted_token):
    return decrypted_token['jti'] in BLACKLIST

@app.route("/logout", methods=["DELETE"])
@jwt_required()
def logout():
    jti = get_jwt()["jti"]
    BLACKLIST.add(jti)
    return jsonify({"success": "Successfully logged out"}), 200
        


#EVENT CRUD
#fetch all events
@app.route('/events', methods=['GET'])
@jwt_required()
def get_events():
    events = Event.query.all()
    event_list = [{
        "id": event.id,
        "title": event.title,
        "image":event.image,
        "description": event.description,
        "start_date": event.start_date,
        "end_date": event.end_date,
        "location": event.location,
        "category": event.category,
        "user_id": event.user_id
    } for event in events]
    return jsonify(event_list), 200

#fetch even by id
# @app.route('/events/<int:id>', methods=['GET'])
# def get_event(id):
#     event = Event.query.get(id)
#     if event is None:
#         return jsonify({"error": "Event not found"}), 404

#     return jsonify(event.to_dict()), 200

# fetch events by criteria
@app.route('/events/search', methods=['GET'])
def search_events():
    title = request.args.get('title', default='', type=str)
    category = request.args.get('category', default='', type=str)
    location = request.args.get('location', default='', type=str)
    date = request.args.get('date', default='', type=str)

    query = Event.query

    if title:
        query = query.filter(Event.title.ilike(f'%{title}%'))
    if category:
        query = query.filter(Event.category.ilike(f'%{category}%'))
    if location:
        query = query.filter(Event.location.ilike(f'%{location}%'))
    if date:
        try:
            # Assuming date is passed in 'YYYY-MM-DD' format
            date_obj = datetime.strptime(date, '%Y-%m-%d')
            query = query.filter(Event.date == date_obj)
        except ValueError:
            return jsonify({"error": "Invalid date format. Use YYYY-MM-DD."}), 400

    events = query.all()

    if not events:
        return jsonify({"error": "No events found"}), 404

    return jsonify([e.to_dict() for e in events]), 200

# Create event
@app.route('/events', methods=['POST'])
@jwt_required()
def create_event():
    current_user_id = get_jwt_identity()
    current_user = User.query.get(current_user_id)

    if not current_user:
        return jsonify({"error": "User not found"}), 404

    data = request.get_json()

    required_fields = ['title', 'image', 'description', 'start_date', 'end_date', 'location', 'category']
    for field in required_fields:
        if field not in data:
            return jsonify({"error": f"Missing required field: {field}"}), 400

    try:
        start_date = datetime.fromisoformat(data['start_date'])
        end_date = datetime.fromisoformat(data['end_date'])
    except ValueError:
        return jsonify({"error": "Invalid date format. Use ISO format (YYYY-MM-DDTHH:MM:SS)"}), 400

    if end_date <= start_date:
        return jsonify({"error": "End date must be after start date"}), 400

    try:
        new_event = Event(
            user_id=current_user.id,
            title=data['title'],
            image=data['image'],
            description=data['description'],
            start_date=start_date,
            end_date=end_date,
            location=data['location'],
            category=data['category'],
        )

        db.session.add(new_event)
        db.session.commit()

        return jsonify({
            "success": "Event created successfully",
            "event_id": new_event.id,
            "event": new_event.to_dict()
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500

# update event
@app.route('/events/<int:event_id>', methods=['PUT'])
@jwt_required()
def update_event(event_id):
    current_user_id = get_jwt_identity()
    event = Event.query.options(joinedload(Event.booked_events).joinedload(BookedEvents.user)).get(event_id) 

    if event is None:
        return jsonify({"error": "Event not found"}), 404

    if current_user_id != event.user_id:
        return jsonify({"error": "Unauthorized"}), 403

    data = request.get_json()

    if 'start_date' in data:
        start_date = datetime.fromisoformat(data['start_date'])
        if 'end_date' in data and datetime.fromisoformat(data['end_date']) <= start_date:
            return jsonify({"error": "end_date must be after start_date."}), 400
        event.start_date = start_date

    if 'end_date' in data:
        end_date = datetime.fromisoformat(data['end_date'])
        if end_date <= event.start_date:
            return jsonify({"error": "end_date must be after start_date."}), 400
        event.end_date = end_date

    if 'title' in data:
        event.title = data['title']
    # if 'price' in data:
    #     event.price = float(data['price'])
    if 'image' in data:
        event.image = data['image']
    if 'description' in data:
        event.description = data['description']
    if 'location' in data:
        event.location = data['location']
    if 'category' in data:
        event.category = data['category']

    db.session.commit()

    # Fetch the users who booked this event
    bookings = BookedEvents.query.filter_by(event_id=event_id).all()
    recipients = [booking.user.email for booking in bookings]

    # Send emails to the attendees
    if recipients:
        msg = Message(
            subject=f"Update on Event: {event.title}",
            recipients=recipients,
            body=f"Dear Attendee,\n\nThe event '{event.title}' has been updated. Please check the event details for the latest information.\n\nBest regards,\nEvent Organizer"
        )

        try:
            mail.send(msg)
            print(f"Email sent successfully to: {', '.join(recipients)}")
        except Exception as e:
            print(f"Failed to send email: {', '.join(recipients)}, error={str(e)}")

    # Return a success response
    return jsonify({"success": "Event updated successfully", "event": event.to_dict()}), 200


# BOOKED EVENTS
# Get all booked events for a user
@app.route('/users/<int:user_id>', methods=['GET'])
@jwt_required()
def get_booked_events(user_id):
    current_user_id = get_jwt_identity()
    if current_user_id != user_id:
        return jsonify({"error": "Unauthorized access"}), 403

    entries = BookedEvents.query.filter_by(user_id=user_id).all()
    result = [entry.to_dict() for entry in entries]
    
    return jsonify(result), 200

#Get all booked users for an event
@app.route('/event/<int:event_id>/booked_users', methods=['GET'])
@jwt_required()
def get_booked_users(event_id):
    current_user_id = get_jwt_identity()
    event = Event.query.get(event_id)

    if event is None:
        return jsonify({"error": "Event not found"}), 404

    if event.user_id != current_user_id:
        return jsonify({"error": "Unauthorized access"}), 403

    booked_events = BookedEvents.query.filter_by(event_id=event_id).all()
    
    # Extract user IDs from booked events
    user_ids = [be.user_id for be in booked_events]
    
    # Query users who booked the event
    users = User.query.filter(User.id.in_(user_ids)).all()
    
    # Convert the users to a dictionary format
    users_dict = [user.to_dict() for user in users]
    
    return jsonify(users_dict)

# cancel booked event
@app.route('/booked_events/<int:booked_event_id>', methods=['DELETE'])
@jwt_required()
def cancel_booked_event(booked_event_id):
    current_user_id = get_jwt_identity() 
    booked_event = BookedEvents.query.get(booked_event_id) 

    if not booked_event:
        return jsonify({"error": "Booked event not found"}), 404 

    if current_user_id != booked_event.user_id:
        return jsonify({"error": "Unauthorized access"}), 403 

    # Delete the booked event
    db.session.delete(booked_event)
    db.session.commit()

    return jsonify({"success": "Booked event canceled successfully"}), 200  

# GET CANCELED EVENTS
@app.route('/canceled_events', methods=['GET'])
@jwt_required()
def get_canceled_events():
    current_user_id = get_jwt_identity()
    
    # Get canceled events for the currently logged-in user
    canceled_events = BookedEvents.query.filter_by(user_id=current_user_id, canceled=True).all()

    return jsonify({
        "events": [event.event.to_dict() for event in canceled_events]
    }), 200

# GET UPCOMING EVENTS
@app.route('/events/upcoming', methods=['GET'])
@jwt_required()
def get_upcoming_events():
    current_user_id = get_jwt_identity()
    now = datetime.now()
    
    # Get upcoming events for the currently logged-in user
    booked_events = BookedEvents.query.filter_by(user_id=current_user_id).all()
    upcoming_events = [event for event in booked_events if event.event.start_date > now]

    return jsonify({
        "events": [event.event.to_dict() for event in upcoming_events]
    }), 200
    

# GET EVENTS BY CATEGORY
@app.route('/events/category/<string:category>', methods=['GET'])
def get_events_by_category(category):
    events = Event.query.filter_by(category=category).all()
    
    return jsonify({
        "events": [event.to_dict() for event in events]
    }), 200

# GET PAST EVENTS
@app.route('/events/past', methods=['GET'])
@jwt_required()
def get_past_events():
    current_user_id = get_jwt_identity()
    now = datetime.now()
    
    # Get past events for the currently logged-in user
    booked_events = BookedEvents.query.filter_by(user_id=current_user_id).all()
    past_events = [event for event in booked_events if event.event.end_date < now]

    return jsonify({
        "events": [event.event.to_dict() for event in past_events]
    }), 200

# get events by current user
@app.route('/users/<int:user_id>/events', methods=['GET'])
def get_events_by_user(user_id):
    user = User.query.get(user_id)

    if not user:
        return jsonify({"error": "User not found"}), 404

    events = Event.query.filter_by(user_id=user_id).all()
    
    return jsonify({
        "events": [event.to_dict() for event in events]
    }), 200


# delete/cancel an event
@app.route('/events/<int:event_id>', methods=['DELETE'])
@jwt_required()
def delete_event(event_id):
    current_user_id = get_jwt_identity() 
    event = Event.query.get(event_id)

    if event is None:
        return jsonify({"error": "Event not found"}), 404

    # Check if the current user is the owner of the event
    if event.user_id != current_user_id:
        return jsonify({"error": "You do not have permission to delete this event"}), 403

    # Fetch the users who booked this event
    bookings = BookedEvents.query.filter_by(event_id=event_id).all()
    recipients = [booking.user.email for booking in bookings]

    # Delete all related records
    BookedEvents.query.filter_by(event_id=event_id).delete()
    Payment.query.filter_by(event_id=event_id).delete()
    Ticket.query.filter_by(event_id=event_id).delete()
    Review.query.filter_by(event_id=event_id).delete()
    WishListAndNotification.query.filter_by(event_id=event_id).delete()

    # Delete the event
    db.session.delete(event)
    db.session.commit()

    # Send cancellation emails to attendees
    if recipients:
        msg = Message(
            subject="Event Cancellation Notification",
            recipients=recipients,  # Send to actual attendees
            body=f"We regret to inform you that the event '{event.title}' has been canceled. "
                 "You will receive a refund shortly.\n\nBest regards,\nYour Eventbite Team"
        )

        try:
            mail.send(msg)
            print(f"Email sent successfully to: {', '.join(recipients)}, event='{event.title}'")
        except Exception as e:
            print(f"Failed to send email to: {', '.join(recipients)}, event='{event.title}', error={str(e)}")

    # Return a success response
    return jsonify({"message": "Event and related bookings deleted successfully"}), 200

# TICKET CRUD
# create ticket
@app.route('/tickets', methods=['POST'])
@jwt_required()
def create_tickets():
    try:
        current_user_id = get_jwt_identity()
        current_user = User.query.get(current_user_id)

        if not current_user:
            return jsonify({"error": "User not found"}), 404

        data = request.get_json()
        event_id = data.get('event_id')
        tickets = data.get('tickets', [])

        if not event_id or not tickets:
            return jsonify({"error": "Missing event_id or tickets"}), 400

        # Check if event exists
        event = Event.query.get(event_id)
        if not event:
            return jsonify({"error": "Event not found"}), 404

        if event.user_id != current_user.id:
            return jsonify({"error": "You do not have permission to add tickets to this event"}), 403

        for ticket in tickets:
            ticket_type = ticket.get('ticket_type')
            ticket_price = ticket.get('ticket_price')

            if not ticket_type:
                return jsonify({"error": "Missing ticket_type"}), 400

            if ticket_price is None:
                return jsonify({"error": "Missing ticket_price"}), 400

            try:
                ticket_price = float(ticket_price)
            except ValueError:
                return jsonify({"error": "Invalid ticket_price format"}), 400

            if ticket_price <= 0:
                return jsonify({"error": "Ticket price must be greater than zero"}), 400

            new_ticket = Ticket(
                ticket_type=ticket_type,
                ticket_price=ticket_price,
                event_id=event_id,
                user_id=current_user.id
            )
            db.session.add(new_ticket)

        db.session.commit()
        return jsonify({'success': True}), 201

    except Exception as e:
        db.session.rollback()
        app.logger.error(f"Error in /tickets endpoint: {str(e)}")
        return jsonify({"error": "Internal server error: " + str(e)}), 500
    
# FETCH TICKETS BY event_id
@app.route('/tickets/<int:event_id>', methods=['GET'])
def get_tickets_by_event(event_id):
    print(f"fetching tickets for event:{event_id}")
    try:
        tickets = Ticket.query.filter_by(event_id=event_id).all()
        tickets_data = [ticket.to_dict() for ticket in tickets]
        return jsonify(tickets_data), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# fetch events by id
@app.route('/events/<int:id>', methods=['GET'])
def get_event(id):
    event = Event.query.get(id)
    if event is None:
        return jsonify({"error": "Event not found"}), 404

    # Include tickets in the event data
    event_data = event.to_dict()
    event_data['tickets'] = [ticket.to_dict() for ticket in event.tickets]

    return jsonify(event_data), 200


# qr-coded bookevent
@app.route('/events/<int:event_id>/book', methods=['POST'])
@jwt_required()
def bookevent(event_id):
    data = request.get_json()
    
    current_user_id = get_jwt_identity()
    current_user = User.query.get(current_user_id)
    
    if not current_user:
        return jsonify({"error": "User not found"}), 404
    
    # Check if event exists
    event = Event.query.get(event_id)
    if not event:
        return jsonify({"error": "Event not found"}), 404
    
    ticket_selections = data.get('ticket_selections', [])
    payment_method = data.get('payment_method')

    if not ticket_selections:
        return jsonify({"error": "No tickets selected"}), 400

    if not payment_method:
        return jsonify({"error": "Payment method is required"}), 400

    existing_booking = BookedEvents.query.filter_by(user_id=current_user.id, event_id=event_id).first()
    if existing_booking:
        return jsonify({"error": "You have already booked this event"}), 400

    # Create a new booking event record
    new_booking = BookedEvents(
        event_id=event_id,
        user_id=current_user.id
    )
    db.session.add(new_booking)
    db.session.flush()

    ticket_details = []
    primary_ticket_id = None
    for selection in ticket_selections:
        ticket_id = selection.get('ticket_id')
        quantity = selection.get('quantity', 1)
        
        # Check if the ticket exists and belongs to the event
        ticket = Ticket.query.filter_by(id=ticket_id, event_id=event_id).first()
        if not ticket:
            return jsonify({"error": f"Ticket with id {ticket_id} not found for this event"}), 404
        
        # Break the ticket into ticket_type and ticket_price
        ticket_type = ticket.ticket_type
        ticket_price = ticket.ticket_price
        if primary_ticket_id is None:
            primary_ticket_id = ticket.id
        
        # Store ticket details for QR code and email
        ticket_details.append(f'Type: {ticket_type}, Price: {ticket_price}, Quantity: {quantity}')
        
        # Create a booked ticket record
        booked_ticket = BookedTicket(
            booked_event_id=new_booking.id,
            ticket_id=ticket.id,
            quantity=quantity
        )
        db.session.add(booked_ticket)

    payment = Payment(
        payment_method=payment_method,
        user_id=current_user.id,
        event_id=event_id,
        ticket_id=primary_ticket_id
    )
    db.session.add(payment)
    db.session.commit()
    
    # Generate the QR code with event and ticket details
    qr_data = f"Event: {event.title}, Tickets: {', '.join(ticket_details)}"
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=4,  # Smaller size
        border=2,
    )
    qr.add_data(qr_data)
    qr.make(fit=True)
    
    img = qr.make_image(fill='black', back_color='white')
    img_buffer = BytesIO()
    img.save(img_buffer, 'PNG')
    img_buffer.seek(0)
    
    # Create PDF with event and ticket details along with the QR code
    pdf_buffer = BytesIO()
    pdf = canvas.Canvas(pdf_buffer, pagesize=letter)
    pdf.setTitle(f"{event.title} - Ticket Details")
    
    # Add Event Title
    pdf.setFont("Helvetica-Bold", 20)
    pdf.setFillColor(colors.darkblue)
    pdf.drawString(1 * inch, 10 * inch, f"Event: {event.title}")
    
    # Add Event Date and Location
    pdf.setFont("Helvetica", 12)
    pdf.setFillColor(colors.black)
    pdf.drawString(1 * inch, 9.5 * inch, f"Date: {event.start_date} to {event.end_date}")
    pdf.drawString(1 * inch, 9.25 * inch, f"Location: {event.location}")
    
    # Add Ticket Details
    pdf.setFont("Helvetica-Bold", 14)
    pdf.drawString(1 * inch, 8.75 * inch, "Ticket Details:")
    
    pdf.setFont("Helvetica", 12)
    y_position = 8.5 * inch
    for detail in ticket_details:
        pdf.drawString(1 * inch, y_position, f"- {detail}")
        y_position -= 0.25 * inch
    
    # Draw the QR code onto the PDF
    pdf.drawImage(ImageReader(img_buffer), 1 * inch, y_position - 2 * inch, 2 * inch, 2 * inch)
    
    pdf.save()
    pdf_buffer.seek(0)
    
    # Create email with embedded QR code
    msg = Message('Ticket Booking Confirmation',
                  sender='phamimuswendy@gmail.com',
                  recipients=[current_user.email])
    msg.body = f"""
    Dear {current_user.firstname},

    Your ticket for the event "{event.title}" has been successfully booked.

    Ticket Details:
    {', '.join(ticket_details)}

    Please find the attached PDF containing your ticket details and QR code.

    Thank you for booking with us!

    Best Regards,
    Your Event Team
    """
    
    # Attach the PDF with the ticket details and QR code
    msg.attach(f"{event.title}_Ticket_Details.pdf", "application/pdf", pdf_buffer.read())
    
    if app.config['MAIL_USERNAME'] and app.config['MAIL_PASSWORD']:
        mail.send(msg)
    
    return jsonify({"success": "Booking successful", "booked_event": new_booking.to_dict()}), 201


# fetch booked tickets
@app.route('/events/<int:event_id>/booked-tickets', methods=['GET'])
@jwt_required()
def get_booked_tickets_for_event(event_id):
    current_user_id = get_jwt_identity()

    # Check if the user exists
    current_user = User.query.get(current_user_id)
    if not current_user:
        return jsonify({"error": "User not found"}), 404

    # Check if the event exists
    event = Event.query.get(event_id)
    if not event:
        return jsonify({"error": "Event not found"}), 404

    # Fetch the booked event for the user and the event
    booked_event = BookedEvents.query.filter_by(user_id=current_user.id, event_id=event_id).first()
    if not booked_event:
        return jsonify({"message": "No tickets booked for this event"}), 404

    # Prepare the response
    booked_tickets_list = []
    for booked_ticket in booked_event.booked_tickets:
        booked_tickets_list.append({
            "ticket_id": booked_ticket.ticket.id,
            "ticket_type": booked_ticket.ticket.ticket_type,
            "ticket_price": booked_ticket.ticket.ticket_price,
            "quantity": booked_ticket.quantity
        })

    return jsonify({
        "event_id": event.id,
        "event_title": event.title,
        "booked_tickets": booked_tickets_list
    }), 200

# View ticket types for an event
@app.route('/events/<int:event_id>/tickets', methods=['GET'])
@jwt_required()
def get_tickets(event_id):
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    event = Event.query.get(event_id)
    
    if user is None or event is None:
        return jsonify({"error": "User or event not found"}), 404

    tickets = Ticket.query.filter_by(event_id=event_id).all()
    ticket_list = [ticket.to_dict() for ticket in tickets]
    
    return jsonify(ticket_list), 200

# Purchase a ticket
@app.route('/tickets/<int:ticket_id>/purchase', methods=['POST'])
@jwt_required()
def purchase_ticket(ticket_id):
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    ticket = Ticket.query.get(ticket_id)
    
    if user is None or ticket is None:
        return jsonify({"error": "User or ticket not found"}), 404
    
    data = request.get_json()
    payment = Payment(
        payment_method=data['payment_method'],
        user_id=current_user_id,
        event_id=ticket.event_id,
        ticket_id=ticket_id
    )
    db.session.add(payment)
    db.session.commit()
    
    return jsonify({"success": "Ticket purchased successfully", "payment_id": payment.id}), 201

#PAYMENTS
#Complete payment
@app.route('/payments/<int:payment_id>/complete', methods=['POST'])
@jwt_required()
def complete_payment(payment_id):
    payment = Payment.query.get(payment_id)
    
    if payment is None:
        return jsonify({"error": "Payment not found"}), 404 
    
    db.session.commit()
    
    return jsonify({"success": "Payment completed successfully"}), 200

# Create a Review
@app.route('/events/<int:event_id>/reviews', methods=['POST'])
@jwt_required()
def create_review(event_id):
    current_user_id = get_jwt_identity()
    data = request.get_json()
    event = Event.query.get(event_id)
    
    comment = data.get('comment')
    rating = data.get('rating')

    if event is None:
        return jsonify({"error": "Event not found"}), 404

    if not comment or not rating:
        return jsonify({"error": "Comment and rating are required"}), 400
    
    try:
        rating = int(rating)  # Ensure rating is an integer
    except ValueError:
        return jsonify({"error": "Rating must be a number between 1 and 5"}), 400

    if rating < 1 or rating > 5:
        return jsonify({"error": "Rating must be between 1 and 5"}), 400

    has_booking = BookedEvents.query.filter_by(user_id=current_user_id, event_id=event_id).first()
    if has_booking is None:
        return jsonify({"error": "You can only review events you booked"}), 403

    if event.end_date > datetime.now():
        return jsonify({"error": "Reviews are only available after the event has ended"}), 403

    existing_review = Review.query.filter_by(user_id=current_user_id, event_id=event_id).first()
    if existing_review is not None:
        return jsonify({"error": "You have already reviewed this event"}), 400

    new_review = Review(
        comment=comment,
        rating=rating,
        user_id=current_user_id,
        event_id=event_id
    )
    
    db.session.add(new_review)
    db.session.commit()
    return jsonify({"success": "Review added successfully"}), 201


# Get All Reviews for an Event
@app.route('/events/<int:event_id>/reviews', methods=['GET'])
def get_reviews(event_id):
    reviews = db.session.query(Review, User).join(User, Review.user_id == User.id).filter(Review.event_id == event_id).all()
    review_list = [{
        "id": review.id,
        "comment": review.comment,
        "rating": review.rating,
        "user_id": user.id,
        "user_firstname": user.firstname,
        "user_lastname": user.lastname,
        # Assuming you want to add user_profile_picture if it exists
        "user_profile_picture": getattr(user, 'profile_picture', None)
    } for review, user in reviews]
    
    return jsonify(review_list), 200

# add event to wishlist
@app.route('/events/<int:event_id>/wishlist', methods=['POST'])
@jwt_required()
def add_to_wishlist(event_id):
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    event = Event.query.get(event_id)

    if user is None or event is None:
        return jsonify({"error": "User or event not found"}), 404

    existing_entry = WishListAndNotification.query.filter_by(
        user_id=current_user_id,
        event_id=event_id,
        entry_type='wishlist'
    ).first()

    if existing_entry:
        return jsonify({"error": "Event already in wishlist"}), 400

    wishlist_entry = WishListAndNotification(
        user_id=current_user_id,
        event_id=event_id,
        entry_type='wishlist'
    )
    db.session.add(wishlist_entry)
    db.session.commit()

    # Create a notification
    notification = WishListAndNotification(
        user_id=current_user_id,
        event_id=event_id,
        entry_type='notification',
        message=f"Event '{event.title}' has been added to your wishlist."
    )
    db.session.add(notification)
    db.session.commit()
    
    # Send an email
    msg = Message(
        subject="Event Added to Wishlist",
        recipients=[user.email],
        body=(
            f"Hello {user.firstname},\n\n"
            f"The event '{event.title}' has been added to your wishlist. "
            "You will receive any updates regarding this event as well as other similar events.\n\n"
            "Thank you!"
        )
    )

    try:
        mail.send(msg)
        print(f"Email sent successfully: recipient={user.email}, event='{event.title}'")
    except Exception as e:
        print(f"Failed to send email: recipient={user.email}, event='{event.title}', error={str(e)}")

    # Return a success response
    return jsonify({"message": "Event added to wishlist"}), 200


# delete all notifications
@app.route('/notifications', methods=['DELETE'])
@jwt_required()
def remove_all_notifications():
    current_user_id = get_jwt_identity()

    # Log the current user ID
    print(f"Removing all notifications for user ID: {current_user_id}")

    # Delete all notifications for the current user
    notifications_to_delete = WishListAndNotification.query.filter_by(
        user_id=current_user_id,
        entry_type='notification'
    ).all()

    if not notifications_to_delete:
        return jsonify({"message": "No notifications to remove"}), 404

    for notification in notifications_to_delete:
        db.session.delete(notification)

    db.session.commit()

    print("All notifications removed successfully")
    return jsonify({"message": "All notifications removed successfully"}), 200

# delete all wishlists
@app.route('/wishlists', methods=['DELETE'])
@jwt_required()
def remove_all_wishlists():
    current_user_id = get_jwt_identity()

    # Log the current user ID
    print(f"Removing all wishlist entries for user ID: {current_user_id}")

    # Delete all wishlist entries for the current user
    wishlists_to_delete = WishListAndNotification.query.filter_by(
        user_id=current_user_id,
        entry_type='wishlist'
    ).all()

    if not wishlists_to_delete:
        return jsonify({"message": "No wishlist entries to remove"}), 404

    for wishlist in wishlists_to_delete:
        db.session.delete(wishlist)

    db.session.commit()

    print("All wishlist entries removed successfully")
    return jsonify({"message": "All wishlist entries removed successfully"}), 200


# Get all wishlist items and notifications for a user
@app.route('/users/<int:user_id>/wish_list_and_notifications', methods=['GET'])
@jwt_required()
def get_wishlist_and_notifications(user_id):
    current_user_id = get_jwt_identity()
    
    if current_user_id != user_id:
        return jsonify({"error": "Unauthorized access"}), 403
    
    # Get only wishlist entries
    entries = WishListAndNotification.query.filter_by(user_id=user_id, entry_type='wishlist').all()
    result = []
    
    for entry in entries:
        event = Event.query.get(entry.event_id)
        if event:
            result.append(event.to_dict())  # Only include event details
    
    return jsonify(result), 200

# Delete event from wishlist
@app.route('/wish_list_and_notifications/event/<int:event_id>', methods=['DELETE'])
@jwt_required()
def delete_wishlist_entry(event_id):
    current_user_id = get_jwt_identity()

    # Find the wishlist entry by event_id
    wishlist_entry = WishListAndNotification.query.filter_by(
        event_id=event_id,
        user_id=current_user_id,
        entry_type='wishlist'
    ).first()

    if not wishlist_entry:
        return jsonify({"error": "Wishlist entry not found"}), 404

    # Remove the wishlist entry
    db.session.delete(wishlist_entry)

    # Find and remove the associated notification if it exists
    notification_entry = WishListAndNotification.query.filter_by(
        user_id=current_user_id,
        event_id=event_id,
        entry_type='notification'
    ).first()

    if notification_entry:
        db.session.delete(notification_entry)

    db.session.commit()

    return jsonify({"message": "Event removed from wishlist and notifications"}), 200

@app.route('/book_ticket', methods=['POST'])
@jwt_required()
def book_ticket():
    data = request.json
    user_id = get_jwt_identity()
    event_id = data.get('event_id')
    ticket_id = data.get('ticket_id')
    quantity = data.get('quantity')

    # Validate input
    if not all([user_id, event_id, ticket_id, quantity]):
        return jsonify({'message': 'Missing required parameters'}), 400

    
    # Fetch the ticket and event
    ticket = Ticket.query.get(ticket_id)
    event = Event.query.get(event_id)

    if not ticket or not event:
        return jsonify({'message': 'Event or Ticket not found'}), 404

    # Validate ticket belongs to the event
    if ticket.event_id != event_id:
        return jsonify({'message': 'Ticket does not belong to the specified event'}), 400

    # Fetch the user to check existence
    user = User.query.get(user_id)
    if not user:
        return jsonify({'message': 'User not found'}), 404


    # Create a new booked event record
    booked_event = BookedEvents(user_id=user_id, event_id=event_id)
    db.session.add(booked_event)

    # Create a new payment record (optional, if you want to track payments)
    payment = Payment(user_id=user_id, event_id=event_id, ticket_id=ticket_id, payment_method="Credit Card")
    db.session.add(payment)
    
    db.session.commit()

    return jsonify({'message': 'Tickets booked successfully'}), 200

# EVENT ANALYTICS
@app.route('/analytics/event/<int:event_id>', methods=['GET'])
@jwt_required()
def get_event_analytics(event_id):
    current_user_id = get_jwt_identity()
    
    # Ensure the user is the creator of the event
    event = Event.query.filter_by(id=event_id, user_id=current_user_id).first()
    if not event:
        return jsonify({"error": "Event not found or you're not authorized"}), 404

    try:
        # Aggregate ticket sales data
        total_sales = db.session.query(func.sum(Ticket.ticket_price)).filter_by(event_id=event_id).scalar()
        
        # Aggregate attendee demographics data
        attendee_count = db.session.query(Ticket).filter_by(event_id=event_id).count()
        
        # Example data to return
        analytics_data = {
            "total_sales": total_sales if total_sales else 0,
            "attendee_count": attendee_count,
            
        }

        return jsonify(analytics_data), 200
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500



if __name__ == '__main__':
    app.run(debug=True)
