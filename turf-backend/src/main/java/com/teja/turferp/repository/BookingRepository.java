package com.teja.turferp.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.teja.turferp.model.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByTurfIdAndBookingDate(
            Long turfId,
            LocalDate bookingDate
    );
}