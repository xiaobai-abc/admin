import { ref, inject, computed } from "vue";

export function useForm() {
  const errors = inject("errors");
  const formRef = inject("formRef");
  const validate = inject("validate");
  const validateFields = inject("validateFields");
  return {
    errors: computed(() => errors.value),
    formContext: computed(() => formRef.value),
    validate,
    validateFields
  };
}
