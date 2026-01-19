name: Feature Request
description: Suggest a new feature for InsureChime
title: "[FEATURE] "
labels: ["enhancement", "feature-request"]

body:
  - type: markdown
    attributes:
      value: |
        Thank you for suggesting a feature! Please describe your feature request below.

  - type: checkboxes
    id: checks
    attributes:
      label: Pre-submission Checks
      description: Please verify the following
      options:
        - label: I have searched for existing feature requests
          required: true
        - label: This is not a duplicate
          required: true

  - type: textarea
    id: description
    attributes:
      label: Feature Description
      description: Clear and concise description of the feature
      placeholder: "Describe the feature here..."
    validations:
      required: true

  - type: textarea
    id: problem
    attributes:
      label: Problem it Solves
      description: What problem does this feature solve?
      placeholder: "What problem does this solve?..."
    validations:
      required: true

  - type: textarea
    id: solution
    attributes:
      label: Proposed Solution
      description: How should this feature work?
      placeholder: "Describe how this feature should work..."
    validations:
      required: true

  - type: textarea
    id: alternatives
    attributes:
      label: Alternative Solutions
      description: Have you considered other approaches?
      placeholder: "Any alternatives you've thought of?..."

  - type: textarea
    id: examples
    attributes:
      label: Use Cases
      description: Real-world use cases for this feature
      placeholder: "Describe use cases..."

  - type: textarea
    id: additional
    attributes:
      label: Additional Context
      description: Any other relevant information
      placeholder: "Add any other context here..."
