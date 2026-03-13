package com.deploy.app.service;

import com.deploy.app.entity.Product;
import com.deploy.app.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    @Autowired
    private ProductRepository repo;

    public List<Product> getAll()                              { return repo.findAll(); }
    public Optional<Product> getById(Long id)                  { return repo.findById(id); }
    public Product save(Product p)                             { return repo.save(p); }
    public Optional<Product> update(Long id, Product updated) {
        return repo.findById(id).map(p -> {
            p.setName(updated.getName());
            p.setCategory(updated.getCategory());
            p.setPrice(updated.getPrice());
            return repo.save(p);
        });
    }
    public boolean delete(Long id) {
        if (!repo.existsById(id)) return false;
        repo.deleteById(id); return true;
    }
}
