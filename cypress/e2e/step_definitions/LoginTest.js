import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";

const loginPage = new LoginPage();
const dashboardPage = new DashboardPage();

Given('User is on the Login Page', () => {
    loginPage.visit();
});

When('User enters valid username and password', () => {
    loginPage.enterUsername(loginPage.data.Username);
    loginPage.enterPassword(loginPage.data.Password);
});

When('User clicks the Login button', () => {
    loginPage.clickLogin();
});

Then('User should be redirected to the Dashboard page', () => {
    dashboardPage.verifyDashboardUrl();
});

When('User clicks on the profile picture', () => {
    dashboardPage.clickProfilePicture();
});

When('User clicks the Logout button', () => {
    dashboardPage.clickLogout();
});

Then('User should be redirected to the Login page', () => {
    loginPage.verifyLoginPageUrl();
});
