# LuxeStay Hotel landing page

A responsive hotel landing page served directly by Spring Boot using plain HTML, CSS and JavaScript.

## Requirements
- Java 21+
- Maven 3.9+ (or use your IDE's Maven integration)

## Run locally
```bash
mvn spring-boot:run
```
Open http://localhost:9090

## Build and run JAR
```bash
mvn clean package
java -jar target/luxestay-hotel-0.0.1-SNAPSHOT.jar
```

## Project structure
- `src/main/resources/static/index.html` — page markup
- `src/main/resources/static/css/style.css` — responsive styling
- `src/main/resources/static/js/main.js` — menu, date validation and booking enquiry
- `BookingController.java` — demo booking enquiry endpoint

## Important
The booking endpoint validates an enquiry and returns a confirmation, but does not persist bookings. Before using this for real customers, add a database entity/repository, server-side validation, email/notification handling, rate limiting, and privacy/security controls. Replace the demo hotel name, address, phone, email, room prices and stock photos with your real details.

For deployment, configure the hosting provider's port using `PORT`; the app defaults to 9090 locally.
