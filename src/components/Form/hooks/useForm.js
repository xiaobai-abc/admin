import { ref, inject, computed, unref } from "vue";

export function useForm() {
  const errors = inject("errors", null);
  const formRef = inject("formRef", null);
  const validate = inject("validate", null);
  const validateFields = inject("validateFields", null);
  return {
    errors: computed(() => unref(errors)),
    formContext: computed(() => unref(formRef)),
    validate,
    validateFields
  };
}
