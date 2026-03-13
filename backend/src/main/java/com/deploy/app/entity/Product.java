package com.deploy.app.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String category;

    @Column(nullable = false)
    private double price;

    public Product() {}
    public Product(String name, String category, double price) {
        this.name = name; this.category = category; this.price = price;
    }

    public Long getId()                  { return id; }
    public void setId(Long id)           { this.id = id; }
    public String getName()              { return name; }
    public void setName(String n)        { this.name = n; }
    public String getCategory()          { return category; }
    public void setCategory(String c)    { this.category = c; }
    public double getPrice()             { return price; }
    public void setPrice(double p)       { this.price = p; }
}
