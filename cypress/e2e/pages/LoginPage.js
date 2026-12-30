import Alldata from "../../Data/Shared_Data";
import User_Signup_locatorsPage from "../Locators/LoginLocator";

class LoginPage {
  constructor() {
    this.data = new Alldata();
    this.locators = new User_Signup_locatorsPage();
  }

  visit() {
    cy.visit(this.data.Orange_Hrm_Url);
  }

  enterUsername(username) {
    cy.xpath(this.locators.UserID).clear().type(username);
  }

  enterPassword(password) {
    cy.xpath(this.locators.Password).clear().type(password, { log: false });
  }

  clickLogin() {
    cy.xpath(this.locators.Login).click();
  }

  verifyLoginPageUrl() {
    cy.url().should("eq", this.data.Orange_Hrm_Url);
  }

  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }
}

export default LoginPage;
