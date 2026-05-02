package com.examly.springapp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Biketaxi;
import com.examly.springapp.repository.BiketaxiRepo;

@Service
public class BiketaxiService {
    @Autowired
    private BiketaxiRepo br;
    
    public Biketaxi postAll(Biketaxi b)
    {
        return br.save(b);
    }
    public List<Biketaxi> getAll()
    {
        return br.findAll();
    }

    public Biketaxi updateBiketaxi(int id, Biketaxi b)
    {
        if(br.existsById(id)) {
            b.setId(id);
            return br.save(b);
        }
        return null;
    }

    public boolean deleteBiketaxi(int id)
    {
        if(br.existsById(id)) {
            br.deleteById(id);
            return true;
        }
        return false;
    }
}
