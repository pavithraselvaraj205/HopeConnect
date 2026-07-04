package com.hopeconnect.service;

import com.hopeconnect.entity.Category;
import com.hopeconnect.exception.BadRequestException;
import com.hopeconnect.exception.ResourceNotFoundException;
import com.hopeconnect.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;

@Service
public class CategoryService {

    @Autowired
    private CategoryRepository categoryRepository;

    public List<Category> getAllCategories() {
        seedCategoriesIfEmpty();
        return categoryRepository.findAll();
    }

    public Category getCategoryById(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + id));
    }

    @Transactional
    public Category createCategory(Category category) {
        if (categoryRepository.existsByName(category.getName())) {
            throw new BadRequestException("Category already exists with name: " + category.getName());
        }
        return categoryRepository.save(category);
    }

    @Transactional
    public void deleteCategory(Long id) {
        Category category = getCategoryById(id);
        categoryRepository.delete(category);
    }

    private void seedCategoriesIfEmpty() {
        if (categoryRepository.count() == 0) {
            List<String> defaultCategories = Arrays.asList(
                    "Financial Assistance",
                    "Books",
                    "Laptop / Devices",
                    "Mentorship",
                    "Food Assistance",
                    "Hostel Support",
                    "Course Sponsorship",
                    "Internship Referral"
            );

            for (String catName : defaultCategories) {
                Category cat = new Category();
                cat.setName(catName);
                cat.setDescription("Support category for requests related to " + catName.toLowerCase());
                categoryRepository.save(cat);
            }
        }
    }
}
