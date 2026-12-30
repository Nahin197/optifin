import Alldata from "../../Data/Shared_Data";
import DashboardLocator from "../Locators/dashboardLocator";

class DashboardPage {
  constructor() {
    this.data = new Alldata();
    this.locators = new DashboardLocator();
  }

  verifyDashboardUrl() {
    cy.url().should("eq", this.data.Dashboard_Url);
  }

  clickProfilePicture() {
    cy.xpath(this.locators.ProfilePicture).click();
  }

  clickLogout() {
    cy.get(this.locators.Logout).click();
  }

  logout() {
    this.clickProfilePicture();
    this.clickLogout();
  }
}

export default DashboardPage;
