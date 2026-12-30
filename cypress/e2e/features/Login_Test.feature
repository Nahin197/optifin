Feature: Login Test

    Login and Logout in the OrangeHRM Application

    Scenario: Login and Logout in the OrangeHRM Application With Valid Credentials
        Given User is on the Login Page
        When User enters valid username and password
        And User clicks the Login button
        Then User should be redirected to the Dashboard page
        When User clicks on the profile picture
        And User clicks the Logout button
        Then User should be redirected to the Login page
