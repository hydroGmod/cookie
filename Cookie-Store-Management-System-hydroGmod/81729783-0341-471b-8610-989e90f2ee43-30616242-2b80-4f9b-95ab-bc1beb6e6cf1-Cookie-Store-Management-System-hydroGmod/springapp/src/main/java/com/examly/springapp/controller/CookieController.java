package com.examly.springapp.controller;

import com.examly.springapp.model.Cookie;
import com.examly.springapp.service.CookieService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(originPatterns = "*", allowCredentials = "true")
@RestController
@RequestMapping("/api/cookies")
public class CookieController {
    private final CookieService cookieService;
    
    public CookieController(CookieService cookieService) {
        this.cookieService = cookieService;
    }

    @PostMapping("/addCookie")
    public ResponseEntity<Cookie> addCookie(@RequestBody Cookie cookie) {
        Cookie newCookie = cookieService.saveCookie(cookie);
        return new ResponseEntity<>(newCookie, HttpStatus.OK); 
    }

    @GetMapping("/allCookies")
    public ResponseEntity<List<Cookie>> getAllCookies() {
        List<Cookie> cookies = cookieService.getAllCookies();
        return new ResponseEntity<>(cookies, HttpStatus.OK);
    }

    @GetMapping("/sortedByPrice")
    public ResponseEntity<List<Cookie>> getCookiesSortedByPrice() {
        List<Cookie> cookies = cookieService.getCookiesSortedByPrice();
        return new ResponseEntity<>(cookies, HttpStatus.OK);
    }

    @GetMapping("/byFlavor")
    public ResponseEntity<List<Cookie>> getCookiesByFlavor(@RequestParam String flavor) {
        List<Cookie> cookies = cookieService.getCookiesByFlavor(flavor);
        return new ResponseEntity<>(cookies, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCookie(@PathVariable Long id) {
        cookieService.deleteCookie(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}