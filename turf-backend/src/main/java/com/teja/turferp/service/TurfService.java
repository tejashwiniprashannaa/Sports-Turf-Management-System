package com.teja.turferp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.teja.turferp.model.Turf;
import com.teja.turferp.repository.TurfRepository;

@Service
public class TurfService {

    @Autowired
    private TurfRepository turfRepository;

    public Turf addTurf(Turf turf) {
        return turfRepository.save(turf);
    }

    public List<Turf> getAllTurfs() {
        return turfRepository.findAll();
    }

    public Turf updateTurf(Long id, Turf turf) {

        Turf existingTurf = turfRepository.findById(id).orElseThrow();

        existingTurf.setName(turf.getName());
        existingTurf.setLocation(turf.getLocation());
        existingTurf.setPrice(turf.getPrice());

        return turfRepository.save(existingTurf);
    }

    public void deleteTurf(Long id) {
        turfRepository.deleteById(id);
    }
}