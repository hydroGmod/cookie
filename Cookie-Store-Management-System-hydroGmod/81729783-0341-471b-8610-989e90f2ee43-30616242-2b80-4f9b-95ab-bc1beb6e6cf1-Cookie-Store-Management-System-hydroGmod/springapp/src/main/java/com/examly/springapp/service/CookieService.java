package com.examly.springapp.service;

import com.examly.springapp.model.Cookie;
import com.examly.springapp.repository.CookieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CookieService {
    @Autowired
    private CookieRepository cookieRepository;

    public Cookie saveCookie(Cookie cookie) {
        return cookieRepository.save(cookie);
    }

    public List<Cookie> getAllCookies() {
        return cookieRepository.findAll();
    }

    public List<Cookie> getCookiesByFlavor(String flavor) {
        return cookieRepository.findByFlavor(flavor);
    }

    public List<Cookie> getCookiesSortedByPrice() {
        return cookieRepository.findAllByOrderByPriceAsc();
    }

    public void deleteCookie(Long id) {
        cookieRepository.deleteById(id);
    }
}