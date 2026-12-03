package delassus.training.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import delassus.training.model.Task;

public interface TaskRepository extends JpaRepository<Task, Long> {

}
