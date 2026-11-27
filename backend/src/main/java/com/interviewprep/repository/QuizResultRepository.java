
package com.interviewprep.repository;

import com.interviewprep.QuizResult;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QuizResultRepository
        extends JpaRepository<QuizResult, Long> {
}
