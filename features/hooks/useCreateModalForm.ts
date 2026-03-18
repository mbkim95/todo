import {useState} from "react";

export function useCreateModalForm<T>(
    {
        initialValue,
        validate,
        onSubmit,
        onClose,
    }: {
        initialValue: T;
        validate: (t: T) => boolean;
        onSubmit: (t: T) => void;
        onClose: () => void;
    }) {
    const [form, setForm] = useState<T>(initialValue);

    const reset = () => setForm(initialValue);
    const close = () => {
        reset();
        onClose();
    }

    const submit = () => {
        console.log('submit');
        if (!validate(form)) return;

        onSubmit(form);
        close();
    }

    return {form, setForm, reset, close, submit};
}