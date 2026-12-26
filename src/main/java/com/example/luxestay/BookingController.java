package com.example.luxestay;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class BookingController {
    @PostMapping("/bookings")
    public ResponseEntity<Map<String, String>> createBooking(@RequestBody BookingRequest request) {
        if (request.name() == null || request.name().isBlank()
                || request.email() == null || request.email().isBlank()
                || request.checkIn() == null || request.checkOut() == null
                || !request.checkOut().isAfter(request.checkIn())) {
            return ResponseEntity.badRequest().body(Map.of(
                "message", "Please provide valid details and a check-out date after check-in."
            ));
        }
        // Demo only: this endpoint validates the request but does not save it to a database.
        return ResponseEntity.ok(Map.of(
            "message", "Thank you, " + request.name() + "! Your booking enquiry has been received. Our team will contact you."
        ));
    }

    public record BookingRequest(String name, String email, LocalDate checkIn,
                                 LocalDate checkOut, Integer guests) {}
}
