@CalculatorPage
Feature: Calculator page

  Scenario: Calculator page should have the title "Basic Calculator" title
    Then The title should be equal to "Basic Calculator"

  Scenario Outline:
    When I fill the calculation form with "<operation>"
    And I click the calculate button
    Then The answer field should have value "<expectedResult>"

    Examples:
      | operation   | expectedResult |
      | add         | 30             |
      | subtract    | 10             |
      | multiply    | 200            |
      | divide      | 2              |
      | concatenate | 2010           |