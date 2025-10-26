package com.examly.springapp.repository;

import com.examly.springapp.model.Cookie;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CookieRepository extends JpaRepository<Cookie, Long> {
    List<Cookie> findByFlavor(String flavor);
    List<Cookie> findAllByOrderByPriceAsc();
}