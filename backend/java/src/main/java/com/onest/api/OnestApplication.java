package com.onest.api;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@SpringBootApplication
public class OnestApplication {
 public static void main(String[] args){ SpringApplication.run(OnestApplication.class,args); }
}
@RestController
@RequestMapping("/api")
class CatalogueController {
 record Film(String id,String title,String genre,String description){}
 @GetMapping("/health") public String health(){return "ONEst API is running";}
 @GetMapping("/films") public List<Film> films(){return List.of(
  new Film("demo-01","میان ستاره‌ای","علمی‌تخیلی","نمونه نمایشی کاتالوگ"),
  new Film("demo-02","سایه‌های پنهان","معمایی","نمونه نمایشی کاتالوگ"),
  new Film("demo-03","آخرین افق","ماجراجویی","نمونه نمایشی کاتالوگ")
 );}
}