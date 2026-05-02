package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Biketaxi;
import com.examly.springapp.service.BiketaxiService;
@CrossOrigin(origins="*")
@RestController
@RequestMapping("")
public class ApiController {
    @Autowired
    private BiketaxiService bs;

    @PostMapping("/addBiketaxi")
    public ResponseEntity<Biketaxi> postall(@RequestBody Biketaxi x)
    {
        Biketaxi ob=bs.postAll(x);
        return new ResponseEntity<>(ob,HttpStatus.OK);
    }

    @GetMapping("/getAllBiketaxi")
    public ResponseEntity<List<Biketaxi>> getall()
    {
        List<Biketaxi> li=bs.getAll();
        return new ResponseEntity<>(li,HttpStatus.OK);
    }

    @PutMapping("/updateBiketaxi/{id}")
    public ResponseEntity<Biketaxi> updateBiketaxi(@PathVariable int id, @RequestBody Biketaxi x)
    {
        Biketaxi ob = bs.updateBiketaxi(id, x);
        if(ob != null) {
            return new ResponseEntity<>(ob, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @DeleteMapping("/deleteBiketaxi/{id}")
    public ResponseEntity<String> deleteBiketaxi(@PathVariable int id)
    {
        boolean deleted = bs.deleteBiketaxi(id);
        if(deleted) {
            return new ResponseEntity<>("Deleted successfully", HttpStatus.OK);
        }
        return new ResponseEntity<>("Not found", HttpStatus.NOT_FOUND);
    }
}
