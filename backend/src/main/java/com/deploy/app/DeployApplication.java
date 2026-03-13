package com.deploy.app;

import com.deploy.app.entity.Product;
import com.deploy.app.repository.ProductRepository;
import org.springframework.boot.*;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class DeployApplication {

    public static void main(String[] args) {
        SpringApplication.run(DeployApplication.class, args);
        System.out.println("\n========================================");
        System.out.println("  SKILL-13: Deployment Demo App");
        System.out.println("  Backend : http://localhost:8080");
        System.out.println("  Health  : http://localhost:8080/api/health");
        System.out.println("  Products: http://localhost:8080/api/products");
        System.out.println("========================================\n");
    }

    @Bean
    CommandLineRunner loadData(ProductRepository repo) {
        return args -> {
            if (repo.count() == 0) {
                repo.save(new Product("Laptop Pro",       "Electronics", 75000.00));
                repo.save(new Product("Wireless Mouse",   "Electronics",  1500.00));
                repo.save(new Product("Desk Chair",       "Furniture",   12000.00));
                repo.save(new Product("Standing Desk",    "Furniture",   25000.00));
                repo.save(new Product("Notebook Pack",    "Stationery",    299.00));
            }
        };
    }
}
