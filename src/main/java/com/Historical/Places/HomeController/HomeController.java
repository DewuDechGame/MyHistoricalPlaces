package com.Historical.Places.HomeController;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    @GetMapping("home")
    public String home() {
        return "home";
    }

    @GetMapping("category")
    public String category() {
        return "category";
    }   

    @GetMapping("unesco")
    public String unesco() {
        return "unesco";
    }

    @GetMapping("map")
    public String map() {
        return "map";
    }

    @GetMapping("sample")
    public String sample(){
        return "sample";
    }
}
