
package com.interviewprep;

import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;
import com.interviewprep.repository.QuestionRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import java.io.InputStream;
import java.util.List;

@Component
public class QuestionDataLoader implements CommandLineRunner {

    private final QuestionRepository repository;
    private final ObjectMapper objectMapper;

    public QuestionDataLoader(
            QuestionRepository repository,
            ObjectMapper objectMapper) {
        this.repository = repository;
        this.objectMapper = objectMapper;
    }

    @Override
    public void run(String... args) throws Exception {

        System.out.println("QUESTION DATA LOADER STARTED!");

        InputStream inputStream =
                new ClassPathResource("questions.json").getInputStream();

        List<ImportedQuestion> questions = objectMapper.readValue(
                inputStream,
                new TypeReference<List<ImportedQuestion>>() {}
        );

        int importedCount = 0;
        int skippedCount = 0;

        for (ImportedQuestion item : questions) {

            // Check whether this question already exists
            if (repository.existsBySubjectNameIgnoreCaseAndQuestionText(
                    item.subject, item.question)) {

                skippedCount++;
                continue;
            }

            Question question = new Question();

            question.setSubjectName(item.subject);
            question.setTopic(
                    item.topic == null ? "General" : item.topic
            );
            question.setQuestionText(item.question);

            question.setOptionA(item.options[0]);
            question.setOptionB(item.options[1]);
            question.setOptionC(item.options[2]);
            question.setOptionD(item.options[3]);

            question.setCorrectAnswer(
                    String.valueOf((char) ('A' + item.answer))
            );

            question.setExplanation(item.explanation);
            question.setDifficulty(item.difficulty);

            repository.save(question);
            importedCount++;
        }

        System.out.println(importedCount + " new questions imported!");
        System.out.println(skippedCount + " duplicate questions skipped!");
    }

    private static class ImportedQuestion {
        public String subject;
        public String topic;
        public String difficulty;
        public String question;
        public String[] options;
        public int answer;
        public String explanation;
    }
}
