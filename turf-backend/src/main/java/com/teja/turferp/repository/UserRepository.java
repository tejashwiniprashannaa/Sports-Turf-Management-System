package com.teja.turferp.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.teja.turferp.model.User;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

}