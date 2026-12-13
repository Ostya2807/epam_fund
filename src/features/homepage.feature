@HomePage
Feature: Home page
  Scenario: Homepage should have the "TestSheepNZ Resource Page" title
    Then The title should be equal to "TestSheepNZ Resource Page"

  Scenario: Navigate to the basic calculator page
    When I click to the calculator icon
    Then The url should be equal to "https://testsheepnz.github.io/BasicCalculator.html#main-body"
