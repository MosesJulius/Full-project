package com.example.Business.management.repository;
import com.example.Business.management.model.BankTransaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BankTransactionRepository extends JpaRepository<BankTransaction, Long> {
    // Placeholder - implement BankTransaction entity if needed
}
