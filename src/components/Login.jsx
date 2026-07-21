import React, { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { Form, FormGroup, Label, Input, Button, FormFeedback } from 'reactstrap';

const errorMessages = {
  email: 'Lütfen geçerli bir e-posta adresi giriniz.',
  password: 'Şifreniz en az 8 karakter, 1 büyük harf, 1 küçük harf, 1 rakam ve 1 özel karakter içermelidir.',
};

const emailRegex = /^\S+@\S+\.\S+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '', terms: false });
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [isValid, setIsValid] = useState(false);
  
  const history = useHistory();

  useEffect(() => {
    const newErrors = {};
    if (form.email && !emailRegex.test(form.email)) {
      newErrors.email = errorMessages.email;
    } else {
      newErrors.email = '';
    }
    if (form.password && !passwordRegex.test(form.password)) {
      newErrors.password = errorMessages.password;
    } else {
      newErrors.password = '';
    }
    setErrors(newErrors);

    if (emailRegex.test(form.email) && passwordRegex.test(form.password) && form.terms) {
      setIsValid(true);
    } else {
      setIsValid(false);
    }
  }, [form]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isValid) {
      history.push('/success');
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-sm-8">
          <h2 className="mb-4 text-center">Giriş Yap</h2>
          <Form onSubmit={handleSubmit} className="p-4 border rounded bg-white shadow-sm">
            <FormGroup>
              <Label for="email">E-posta</Label>
              <Input id="email" name="email" type="email" data-cy="email-input" placeholder="ornek@email.com" value={form.email} onChange={handleChange} invalid={!!errors.email} />
              {errors.email && <FormFeedback data-cy="error-message">{errors.email}</FormFeedback>}
            </FormGroup>

            <FormGroup>
              <Label for="password">Şifre</Label>
              <Input id="password" name="password" type="password" data-cy="password-input" placeholder="Şifrenizi giriniz" value={form.password} onChange={handleChange} invalid={!!errors.password} />
              {errors.password && <FormFeedback data-cy="error-message">{errors.password}</FormFeedback>}
            </FormGroup>

            <FormGroup check className="mb-4">
              <Input id="terms" name="terms" type="checkbox" data-cy="terms-checkbox" checked={form.terms} onChange={handleChange} />
              <Label htmlFor="terms" check>Şartları kabul ediyorum</Label>
            </FormGroup>

            <Button color="primary" block disabled={!isValid} type="submit" data-cy="submit-button">
              Giriş Yap
            </Button>
          </Form>
        </div>
      </div>
    </div>
  );
}