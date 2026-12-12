package com.taskmanager.service;

import com.taskmanager.dto.TaskRequest;
import com.taskmanager.dto.TaskResponse;
import com.taskmanager.model.TaskPriority;
import com.taskmanager.model.TaskStatus;

import java.util.List;

public interface TaskService {

    List<TaskResponse> getTasks(TaskStatus status, TaskPriority priority, String search);

    TaskResponse getTaskById(Long id);

    TaskResponse createTask(TaskRequest request);

    TaskResponse updateTask(Long id, TaskRequest request);

    TaskResponse updateTaskStatus(Long id, TaskStatus status);

    void deleteTask(Long id);
}
