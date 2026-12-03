package delassus.training.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record TaskRequest(
        @NotBlank(message = "Le titre est obligatoire") @Size(max = 255, message = "Le titre ne doit pas dépasser 255 caractères") 
        String title,
        boolean done) {
}