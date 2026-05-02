package com.examly.springapp.model;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;

@Entity
public class Biketaxi {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private int id;
    private String name;
    private String bikeNumber;
    private int age;
    private String phoneNumber;
    public Biketaxi() {
    }
    public Biketaxi(String name, String bikeNumber, int age, String phoneNumber) {
        this.name = name;
        this.bikeNumber = bikeNumber;
        this.age = age;
        this.phoneNumber = phoneNumber;
    }
    public int getId() {
        return id;
    }
    public void setId(int id) {
        this.id = id;
    }
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }
    public String getBikeNumber() {
        return bikeNumber;
    }
    public void setBikeNumber(String bikeNumber) {
        this.bikeNumber = bikeNumber;
    }
    public int getAge() {
        return age;
    }
    public void setAge(int age) {
        this.age = age;
    }
    public String getPhoneNumber() {
        return phoneNumber;
    }
    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }
    @Override
    public String toString() {
        return "Biketaxi [id=" + id + ", name=" + name + ", bikeNumber=" + bikeNumber + ", age=" + age
                + ", phoneNumber=" + phoneNumber + "]";
    }
    
}
