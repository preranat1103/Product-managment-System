package com.example.productmanagment.service;

import java.util.List;

import com.example.productmanagment.dto.ProductDTO;
import com.example.productmanagment.dto.ProductResponseDTO;

public interface ProductService {
    
    ProductResponseDTO createProduct(ProductDTO productDTO);
    
    List<ProductResponseDTO> getAllProducts();
    
    ProductResponseDTO getProductById(Long id);
    
    ProductResponseDTO updateProduct(Long id, ProductDTO productDTO);
    
    void deleteProduct(Long id);
}