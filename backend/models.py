from flask_sqlalchemy import SQLAlchemy
from sqlalchemy.orm import validates, relationship

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    firstname = db.Column(db.String(100))
    lastname = db.Column(db.String(100))
    email = db.Column(db.String(100), unique=True, nullable=False)
    password = db.Column(db.String(100), nullable=False)
    
    events = relationship('Event', back_populates='user')
    booked_events = relationship('BookedEvents', back_populates='user')

    @validates('email')
    def validate_email(self, key, email):
        if "@" not in email:
            raise ValueError("Invalid email")
        return email

    def to_dict(self):
        return {
            "id": self.id,
            "firstname": self.firstname,
            "lastname": self.lastname,
            "email": self.email
        }



class Event(db.Model):
    __tablename__ = 'events'
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(100), nullable=False)
    image = db.Column(db.String(255), default="https://images.pexels.com/photos/1906157/pexels-photo-1906157.jpeg?auto=compress&cs=tinysrgb&w=600", nullable=False)
    description = db.Column(db.Text, nullable=False)
    start_date = db.Column(db.DateTime, nullable=False)
    end_date = db.Column(db.DateTime, nullable=False)
    location = db.Column(db.String(200), nullable=False)
    category = db.Column(db.String(200), nullable=False)
    
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'))
    user = relationship('User', back_populates='events')
    booked_events = relationship('BookedEvents', back_populates='event')

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "image": self.image,
            "description": self.description,
            "start_date": self.start_date.isoformat() if self.start_date else None,
            "end_date": self.end_date.isoformat() if self.end_date else None,
            "location": self.location,
            "category": self.category
        }


class Payment(db.Model):
    __tablename__ = 'payments'

    id = db.Column(db.Integer, primary_key=True)
    payment_method = db.Column(db.String(50), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    user = relationship('User', backref='payments')

    event_id = db.Column(db.Integer, db.ForeignKey('events.id'), nullable=False)
    event = relationship('Event', backref='payments')

    ticket_id = db.Column(db.Integer, db.ForeignKey('tickets.id'), nullable=False)
    ticket = relationship('Ticket', backref='payments')

    def to_dict(self):
        return {
            "id": self.id,
            "payment_method": self.payment_method,
            "user_id": self.user_id,
            "event_id": self.event_id,
            "ticket_id": self.ticket_id
        }

class Ticket(db.Model):
    __tablename__ = 'tickets'

    id = db.Column(db.Integer, primary_key=True)
    ticket_type = db.Column(db.String(50), nullable=False)
    ticket_price = db.Column(db.Float(), nullable=False)

    event_id = db.Column(db.Integer, db.ForeignKey('events.id'), nullable=False)
    event = relationship('Event', backref='tickets')

    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    user = relationship('User', backref='tickets')

    def to_dict(self):
        return {
            "id": self.id,
            "ticket_type": self.ticket_type,
            "ticket_price": self.ticket_price,
            "event_id": self.event_id,
            "user_id": self.user_id
        }

class Review(db.Model):
    __tablename__ = 'reviews'

    id = db.Column(db.Integer, primary_key=True)
    comment = db.Column(db.Text, nullable=False)
    rating = db.Column(db.Integer, nullable=False)

    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    user = relationship('User', backref='reviews')

    event_id = db.Column(db.Integer, db.ForeignKey('events.id'), nullable=False)
    event = relationship('Event', backref='reviews')

    def to_dict(self):
        return {
            "id": self.id,
            "comment": self.comment,
            "rating": self.rating,
            "user_id": self.user_id,
            "event_id": self.event_id
        }

class WishListAndNotification(db.Model):
    __tablename__ = 'wish_list_and_notifications'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    user = relationship('User', backref='wish_list_and_notifications')

    event_id = db.Column(db.Integer, db.ForeignKey('events.id'), nullable=False)
    event = relationship('Event', backref='wish_list_and_notifications')

    entry_type = db.Column(db.String(50), nullable=False)
    message = db.Column(db.String(255))
    is_read = db.Column(db.Boolean, default=False)

    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "event_id": self.event_id,
            "entry_type": self.entry_type,
            "message": self.message,
            "is_read": self.is_read
        }


class BookedEvents(db.Model):
    __tablename__ = 'booked_events'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    user = relationship('User', back_populates='booked_events')
    event_id = db.Column(db.Integer, db.ForeignKey('events.id'), nullable=False)
    event = relationship('Event', back_populates='booked_events')

    booked_tickets = relationship('BookedTicket', back_populates='booked_event', cascade="all, delete-orphan")

    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "event": self.event.to_dict(),
            "tickets": [bt.ticket.to_dict() for bt in self.booked_tickets]
        }
    


class BookedTicket(db.Model):
    __tablename__ = 'booked_tickets'
    id = db.Column(db.Integer, primary_key=True)
    booked_event_id = db.Column(db.Integer, db.ForeignKey('booked_events.id'), nullable=False)
    booked_event = relationship('BookedEvents', back_populates='booked_tickets')

    ticket_id = db.Column(db.Integer, db.ForeignKey('tickets.id'), nullable=False)
    ticket = relationship('Ticket')

    quantity = db.Column(db.Integer, nullable=False, default=1)

    def to_dict(self):
        return {
            "id": self.id,
            "ticket": self.ticket.to_dict(),
            "quantity": self.quantity
        }   



