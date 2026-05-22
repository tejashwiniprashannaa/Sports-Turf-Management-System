package com.teja.turferp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.teja.turferp.model.Turf;
import com.teja.turferp.service.TurfService;

@RestController
@RequestMapping("/turfs")
@CrossOrigin("*")
public class TurfController {

    @Autowired
    private TurfService turfService;

    @PostMapping
    public Turf addTurf(@RequestBody Turf turf) {
        return turfService.addTurf(turf);
    }

    @GetMapping
    public List<Turf> getAllTurfs() {
        return turfService.getAllTurfs();
    }

    @PutMapping("/{id}")
    public Turf updateTurf(@PathVariable Long id,
                           @RequestBody Turf turf) {
        return turfService.updateTurf(id, turf);
    }

    @DeleteMapping("/{id}")
    public String deleteTurf(@PathVariable Long id) {

        turfService.deleteTurf(id);

        return "Turf deleted successfully";
    }
}