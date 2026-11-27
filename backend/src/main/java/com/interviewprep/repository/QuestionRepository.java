
package com.interviewprep.repository;

import com.interviewprep.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface QuestionRepository extends JpaRepository<Question, Long> {

    // All questions of a subject
    List<Question> findBySubjectNameIgnoreCase(String subjectName);

    // Filter by subject and topic
    List<Question> findBySubjectNameIgnoreCaseAndTopicIgnoreCase(
            String subjectName, String topic
    );

    // Filter by subject and difficulty
    List<Question> findBySubjectNameIgnoreCaseAndDifficultyIgnoreCase(
            String subjectName, String difficulty
    );

    // Filter by subject, topic and difficulty
    List<Question> findBySubjectNameIgnoreCaseAndTopicIgnoreCaseAndDifficultyIgnoreCase(
            String subjectName, String topic, String difficulty
    );

    // Duplicate question check
    boolean existsBySubjectNameIgnoreCaseAndQuestionText(
            String subjectName, String questionText
    );

    @Query("SELECT DISTINCT q.topic FROM Question q WHERE LOWER(q.subjectName) = LOWER(:subjectName)")
List<String> findDistinctTopicsBySubjectName(
        @Param("subjectName") String subjectName
);
}
