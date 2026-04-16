from models import db, User, Event, Payment, Ticket, Review, WishListAndNotification, BookedEvents
from app import app, bcrypt
from datetime import datetime, timedelta

def seed_data():
    with app.app_context():
        db.drop_all()
        db.create_all()

        password = bcrypt.generate_password_hash('password').decode('utf-8')

        # Users table with real names
        users = [
            User(firstname='Alice', lastname='Johnson', email='alice.johnson@example.com', password=password),
            User(firstname='Bob', lastname='Smith', email='bob.smith@example.com', password=password),
            User(firstname='Carol', lastname='Williams', email='carol.williams@example.com', password=password),
            User(firstname='David', lastname='Brown', email='david.brown@example.com', password=password), 
            User(firstname='Emma', lastname='Jones', email='emma.jones@example.com', password=password),
            User(firstname='Frank', lastname='Garcia', email='frank.garcia@example.com', password=password), 
            User(firstname='Grace', lastname='Martinez', email='grace.martinez@example.com', password=password), 
            User(firstname='Henry', lastname='Taylor', email='henry.taylor@example.com', password=password),
            User(firstname='Ivy', lastname='Anderson', email='ivy.anderson@example.com', password=password), 
            User(firstname='Jack', lastname='Thomas', email='jack.thomas@example.com', password=password)
        ]

        for user in users:
            db.session.add(user)
        
        db.session.commit()

        # Events with realistic images
        events = [
            Event(title='Rock Concert', image='https://media.istockphoto.com/id/1913125761/photo/silhouettes-of-people-dancing-and-rising-hands-at-open-air-summer-festival.jpg?s=612x612&w=is&k=20&c=bES8lAAFylj0RoXpcwCCn3QT0QLLIA4Gj3_m5fg2A8g=', description='A high-energy rock concert featuring top bands.', start_date=datetime.now() + timedelta(days=1), end_date=datetime.now() + timedelta(days=2), location='Madison Square Garden', category='Music', user_id=1), 
            Event(title='Tech Expo',image="https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",  description='A showcase of the latest technology innovations.', start_date=datetime.now() + timedelta(days=3), end_date=datetime.now() + timedelta(days=4), location='Convention Center', category='Technology', user_id=2),
            Event(title='Food Tasting Festival', image="https://plus.unsplash.com/premium_photo-1664790560123-c5f839457591?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGV2ZW50c3xlbnwwfHwwfHx8MA%3D%3D",  description='An event featuring gourmet food from around the world.', start_date=datetime.now() + timedelta(days=5), end_date=datetime.now() + timedelta(days=6), location='Central Park', category='Food', user_id=3),
            Event(title='Art Gallery Opening', image="https://images.unsplash.com/photo-1477281765962-ef34e8bb0967?q=80&w=1933&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description='An exclusive preview of a new art gallery exhibition.', start_date=datetime.now() + timedelta(days=7), end_date=datetime.now() + timedelta(days=8), location='The Louvre', category='Art', user_id=4), 
            Event(title='Science Fair', image= "https://plus.unsplash.com/premium_photo-1681426678542-613c306013e1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",  description='A fair showcasing the latest scientific discoveries.', start_date=datetime.now() + timedelta(days=9), end_date=datetime.now() + timedelta(days=10), location='Science Museum', category='Science', user_id=5),
            Event(title='Book Launch',image="https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",description='A launch event for a new bestselling book.', start_date=datetime.now() + timedelta(days=11), end_date=datetime.now() + timedelta(days=12), location='City Library', category='Literature', user_id=6),
            Event(title='Charity Gala', image="https://media.istockphoto.com/id/1532565814/photo/diverse-young-charity-group-making-hearts.jpg?s=612x612&w=is&k=20&c=RntdlXhMRZevpBrK6DPMom0K1RQIm-_Npzh4UiJ7EyM=",  description='A formal gala to raise funds for charity.', start_date=datetime.now() + timedelta(days=13), end_date=datetime.now() + timedelta(days=14), location='Grand Ballroom', category='Charity', user_id=7),
            Event(title='Dance Workshop',image="https://plus.unsplash.com/premium_photo-1682089706055-d5ef14dc14e4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RGFuY2V8ZW58MHx8MHx8fDA%3D", description='A workshop for learning various dance styles.', start_date=datetime.now() + timedelta(days=15), end_date=datetime.now() + timedelta(days=16), location='Dance Studio', category='Dance', user_id=8),
            Event(title='Film Festival', image="https://images.unsplash.com/photo-1518930259200-3e5b29f42096?q=80&w=1164&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description='An annual film festival showcasing indie films.', start_date=datetime.now() + timedelta(days=17), end_date=datetime.now() + timedelta(days=18), location='Film Theater', category='Film',user_id=9),
            Event(title='Outdoor Adventure',image="https://images.unsplash.com/photo-1414016642750-7fdd78dc33d9?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description='An outdoor adventure event with activities and challenges.', start_date=datetime.now() + timedelta(days=19), end_date=datetime.now() + timedelta(days=20), location='Adventure Park', category='Adventure', user_id=10)
        ]

        for event in events:
            db.session.add(event)

        db.session.commit()

        # Tickets with price
        tickets = [
            Ticket(ticket_type='VIP', ticket_price=100.00, event_id=1, user_id=1),
            Ticket(ticket_type='Early Bird', ticket_price=75.00, event_id=2, user_id=2),
            Ticket(ticket_type='Standard', ticket_price=50.00, event_id=3, user_id=3),
            Ticket(ticket_type='Premium', ticket_price=120.00, event_id=4, user_id=4),
            Ticket(ticket_type='General Admission', ticket_price=40.00, event_id=5, user_id=5),
            Ticket(ticket_type='Regular', ticket_price=60.00, event_id=6, user_id=6),
            Ticket(ticket_type='All Access', ticket_price=150.00, event_id=7, user_id=7),
            Ticket(ticket_type='Early Bird', ticket_price=55.00, event_id=8, user_id=8),
            Ticket(ticket_type='VIP', ticket_price=130.00, event_id=9, user_id=9),
            Ticket(ticket_type='Standard', ticket_price=45.00, event_id=10, user_id=10)
        ]

        for ticket in tickets:
            db.session.add(ticket)

        db.session.commit()

        # Payments
        payments = [
            Payment(payment_method='Credit Card', user_id=1, event_id=1, ticket_id=1),
            Payment(payment_method='PayPal', user_id=2, event_id=2, ticket_id=2),
            Payment(payment_method='Debit Card', user_id=3, event_id=3, ticket_id=3),
            Payment(payment_method='Credit Card', user_id=4, event_id=4, ticket_id=4),
            Payment(payment_method='Credit Card', user_id=5, event_id=5, ticket_id=5),
            Payment(payment_method='PayPal', user_id=6, event_id=6, ticket_id=6),
            Payment(payment_method='Debit Card', user_id=7, event_id=7, ticket_id=7),
            Payment(payment_method='Credit Card', user_id=8, event_id=8, ticket_id=8),
            Payment(payment_method='PayPal', user_id=9, event_id=9, ticket_id=9),
            Payment(payment_method='Debit Card', user_id=10, event_id=10, ticket_id=10)
        ]

        for payment in payments:
            db.session.add(payment)

        db.session.commit()

        # Reviews
        reviews = [
            Review(comment='Fantastic event with great atmosphere!', rating=5, user_id=1, event_id=1),
            Review(comment='The speakers were insightful but the venue was crowded.', rating=4, user_id=2, event_id=2),
            Review(comment='Delicious food and well-organized festival.', rating=5, user_id=3, event_id=3),
            Review(comment='The gallery was stunning, but the opening was too brief.', rating=4, user_id=4, event_id=4),
            Review(comment='A great showcase of science innovations.', rating=5, user_id=5, event_id=5),
            Review(comment='Very engaging book launch event.', rating=4, user_id=6, event_id=6),
            Review(comment='The gala was wonderful and for a good cause.', rating=5, user_id=7, event_id=7),
            Review(comment='Enjoyed the dance workshop, learned a lot.', rating=4, user_id=8, event_id=8),
            Review(comment='The films were captivating but a bit too long.', rating=4, user_id=9, event_id=9),
            Review(comment='Adventure activities were fun but lacked organization.', rating=3, user_id=10, event_id=10)
        ]

        for review in reviews:
            db.session.add(review)

        db.session.commit()

        # WishLists and Notifications
        wish_list_and_notifications = [
            WishListAndNotification(user_id=1, event_id=1, entry_type='wishlist'),
            WishListAndNotification(user_id=2, event_id=2, entry_type='wishlist'),
            WishListAndNotification(user_id=3, event_id=3, entry_type='wishlist'),
            WishListAndNotification(user_id=4, event_id=4, entry_type='wishlist'),
            WishListAndNotification(user_id=4, event_id=5, entry_type='notification', message='Discount for early bird tickets!', is_read=True),
            WishListAndNotification(user_id=5, event_id=6, entry_type='wishlist'),
            WishListAndNotification(user_id=6, event_id=7, entry_type='notification', message='Charity Gala tickets are now on sale.', is_read=False),
            WishListAndNotification(user_id=7, event_id=8, entry_type='wishlist'),
            WishListAndNotification(user_id=8, event_id=9, entry_type='notification', message='Film Festival schedule released.', is_read=True),
            WishListAndNotification(user_id=9, event_id=10, entry_type='wishlist'),
            WishListAndNotification(user_id=10, event_id=1, entry_type='notification', message='Rock Concert tickets are selling fast!', is_read=False)
        ]

        for wish_list_and_notification in wish_list_and_notifications:
            db.session.add(wish_list_and_notification)

        db.session.commit()

        # Booked Events
        booked_events = [
            BookedEvents(user_id=1, event_id=1),
            BookedEvents(user_id=2, event_id=2),
            BookedEvents(user_id=3, event_id=3),
            BookedEvents(user_id=4, event_id=4),
            BookedEvents(user_id=5, event_id=5),
            BookedEvents(user_id=6, event_id=6),
            BookedEvents(user_id=7, event_id=7),
            BookedEvents(user_id=8, event_id=8),
            BookedEvents(user_id=9, event_id=9),
            BookedEvents(user_id=10, event_id=10)
        ]

        for booked_event in booked_events:
            db.session.add(booked_event)

        db.session.commit()

    print("Database seeded!")

if __name__ == "__main__":
    seed_data()
