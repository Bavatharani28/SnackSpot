package com.example.snackspotApi.Controller;

import com.example.snackspotApi.Entity.User;
import com.example.snackspotApi.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserRepository repo;

    
    @PostMapping("/register")
    public String register(@RequestBody User user){

        if(repo.findByUsername(user.getUsername()) != null){
            return "Username already exists!";
        }

        repo.save(user);
        return "User registered successfully!";
    }
    @PostMapping("/login")
    public String login(@RequestBody User user){

        User existingUser = repo.findByUsername(user.getUsername());

        if(existingUser == null){
            return "User not found!";
        }

        if(existingUser.getPassword().equals(user.getPassword())){
            return "Login Successful";
        } else {
            return "Invalid Password";
        }
    }
}
