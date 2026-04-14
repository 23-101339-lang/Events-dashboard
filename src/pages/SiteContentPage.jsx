import { useState } from 'react'
import { Button } from '../components/Button'
import { InputField, TextAreaField } from '../components/FormElements'

export function SiteContentPage() {
  const [form, setForm] = useState({
    heroEn: '',
    heroAr: '',
    aboutEn: '',
    aboutAr: '',
    navigation: '',
  })
  const [errors, setErrors] = useState({})

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    Object.entries(form).forEach(([key, value]) => {
      if (!value.trim()) {
        nextErrors[key] = 'This field is required'
      }
    })

    setErrors(nextErrors)
  }

  return (
    <section>
      <h1 className="page-title">Site Content Management</h1>
      <form onSubmit={onSubmit} className="content-form">
        <article className="content-card">
          <h2>Hero Section</h2>
          <InputField
            label="Hero Title (EN)"
            required
            placeholder="Enter hero title"
            value={form.heroEn}
            onChange={(event) => updateField('heroEn', event.target.value)}
            error={errors.heroEn}
          />
          <InputField
            label="Hero Title (AR)"
            required
            placeholder="ادخل عنوان القسم"
            value={form.heroAr}
            onChange={(event) => updateField('heroAr', event.target.value)}
            error={errors.heroAr}
          />
        </article>

        <article className="content-card">
          <h2>About Section</h2>
          <TextAreaField
            label="About Text (EN)"
            required
            rows={4}
            placeholder="Enter about section text"
            value={form.aboutEn}
            onChange={(event) => updateField('aboutEn', event.target.value)}
            error={errors.aboutEn}
          />
          <TextAreaField
            label="About Text (AR)"
            required
            rows={4}
            placeholder="ادخل نص قسم من نحن"
            value={form.aboutAr}
            onChange={(event) => updateField('aboutAr', event.target.value)}
            error={errors.aboutAr}
          />
        </article>

        <article className="content-card">
          <h2>Navigation</h2>
          <InputField
            label="Navigation Items"
            required
            placeholder="Home, Events, About, Contact"
            value={form.navigation}
            onChange={(event) => updateField('navigation', event.target.value)}
            error={errors.navigation}
          />
          <p className="field-help">Enter navigation items separated by commas</p>
        </article>

        <Button type="submit" className="save-btn">
          Save Changes
        </Button>
      </form>
    </section>
  )
}
