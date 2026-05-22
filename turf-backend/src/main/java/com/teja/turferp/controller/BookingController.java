package com.teja.turferp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.teja.turferp.model.Booking;
import com.teja.turferp.service.BookingService;

@RestController
@RequestMapping("/bookings")
@CrossOrigin("*")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @PostMapping
    public Object createBooking(@RequestBody Booking booking) {

    try {
        return bookingService.createBooking(booking);
    } catch (RuntimeException e) {
        return e.getMessage();
    }
}

    @GetMapping
    public List<Booking> getAllBookings() {
        return bookingService.getAllBookings();
    }
    @DeleteMapping("/{id}")
public String deleteBooking(@PathVariable Long id) {
    bookingService.deleteBooking(id);
    return "Booking deleted successfully";
}
}