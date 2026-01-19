name: Pull Request
description: Create a pull request to contribute changes
title: "[PR] "
labels: ["review-needed"]

body:
  - type: markdown
    attributes:
      value: |
        Thank you for contributing! Please fill out the pull request template below.

  - type: checkboxes
    id: type
    attributes:
      label: Type of Change
      options:
        - label: Bug fix
        - label: New feature
        - label: Breaking change
        - label: Documentation update
        - label: Refactoring
        - label: Performance improvement
    validations:
      required: true

  - type: textarea
    id: description
    attributes:
      label: Description
      description: Describe your changes
      placeholder: "What changes did you make?..."
    validations:
      required: true

  - type: input
    id: issue
    attributes:
      label: Related Issue
      description: Link the issue this PR fixes (e.g., #123)
      placeholder: "Fixes #..."

  - type: textarea
    id: changes
    attributes:
      label: Changes Made
      description: List the specific changes
      placeholder: |
        - Change 1
        - Change 2
        - Change 3
    validations:
      required: true

  - type: textarea
    id: testing
    attributes:
      label: Testing Done
      description: How did you test these changes?
      placeholder: "Describe testing approach..."
    validations:
      required: true

  - type: checkboxes
    id: checklist
    attributes:
      label: Pre-submission Checklist
      options:
        - label: I have tested my changes locally
          required: true
        - label: I have followed the code style guidelines
          required: true
        - label: I have updated documentation as needed
          required: true
        - label: I have added/updated tests
          required: true
        - label: All tests pass locally
          required: true
        - label: I have not introduced breaking changes
          required: true

  - type: textarea
    id: screenshots
    attributes:
      label: Screenshots/Demo
      description: Add screenshots or demo videos if applicable
      placeholder: "Paste images or links here"

  - type: textarea
    id: additional
    attributes:
      label: Additional Notes
      description: Any other information reviewers should know
      placeholder: "Add any other notes here..."
