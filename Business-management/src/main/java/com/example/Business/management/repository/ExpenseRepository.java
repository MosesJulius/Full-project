package com.example.Business.management.repository;

import com.example.Business.management.dto.ExpenseSummaryDto;
import com.example.Business.management.model.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Repository
public interface ExpenseRepository extends JpaRepository<Expense, UUID> {
    @Query("SELECT new com.example.Business.management.dto.ExpenseSummaryDto(" +
           "e.category.id, e.category.name, SUM(e.totalAmount), COUNT(e)) " +
           "FROM Expense e WHERE e.expenseDate BETWEEN :startDate AND :endDate " +
           "GROUP BY e.category.id, e.category.name")
    List<ExpenseSummaryDto> getExpenseSummaryByCategory(@Param("startDate") LocalDate startDate, 
                                                        @Param("endDate") LocalDate endDate);
}

