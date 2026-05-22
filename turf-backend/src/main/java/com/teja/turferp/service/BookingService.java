package com.teja.turferp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.teja.turferp.model.Booking;
import com.teja.turferp.repository.BookingRepository;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    public Booking createBooking(Booking booking) {

        List<Booking> existingBookings =
                bookingRepository.findByTurfIdAndBookingDate(
                        booking.getTurfId(),
                        booking.getBookingDate()
                );

        for (Booking existing : existingBookings) {

            boolean overlap =
                    booking.getStartTime().isBefore(existing.getEndTime()) &&
                    booking.getEndTime().isAfter(existing.getStartTime());

            if (overlap) {
                throw new RuntimeException("Slot already booked");
            }
        }

        return bookingRepository.save(booking);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public void deleteBooking(Long id) {
    bookingRepository.deleteById(id);

    
}
}