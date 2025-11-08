"use server";
import { cookies } from "next/headers";
import { generateHeader } from "../../Context/headerApi";

export const handleDeactivate = async (phone_number, reason) => {
  try {
    const apiRoot = process.env.API_ROOT;
    const url = `${apiRoot}/seller/deactivate`;

    const headers = generateHeader(true);

    const body = {
      seller_id: phone_number,
      reason: reason || "No reason provided",
    };

    const response = await fetch(url, {
      method: "PUT",
      headers,
      body: JSON.stringify(body),
      cache: "no-store",
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Deactivation failed:", errorText);
      return { 
        status: "error", 
        message: errorText || "Failed to deactivate seller" 
      };
    }

    const data = await response.json();
    return {
      status: "success",
      message: data.responseMessage || "Seller deactivated successfully!",
    };
  } catch (error) {
    console.error("Error in handleDeactivate:", error);
    return { 
      status: "error", 
      message: "Unexpected error during deactivation." 
    };
  }
};

export const handleActivate = async (phone_number, reason) => {
  try {
    const apiRoot = process.env.API_ROOT;
    const url = `${apiRoot}/seller/activate`;
    
    const headers = generateHeader(true);

    const body = {
      seller_id: phone_number,
      reason: reason || "No reason provided",
    };

    const response = await fetch(url, {
      method: "PUT",
      headers,
      body: JSON.stringify(body),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("HTTP error:", response.status, response.statusText);
      const errorText = await response.text();
      console.error("Error response:", errorText);
      
      return {
        status: "error",
        message: `Request failed with status ${response.status}`,
      };
    }

    const data = await response.json();
    console.log("Activate response:", data);

    return {
      status: "success",
      message: data.responseMessage || "Seller activated successfully!",
    };
  } catch (error) {
    console.error("An error occurred during activation:", error);
    return {
      status: "error",
      message: "An unexpected error occurred during activation.",
    };
  }
};

export const handleSuspend = async (phone_number, reason) => {
  try {
    const apiRoot = process.env.API_ROOT;
    const url = `${apiRoot}/seller/suspend`;
    
    const headers = generateHeader(true);

    const body = {
      seller_id: phone_number,
      reason: reason || "No reason provided",
    };

    const response = await fetch(url, {
      method: "PUT",
      headers,
      body: JSON.stringify(body),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("HTTP error:", response.status, response.statusText);
      const errorText = await response.text();
      console.error("Error response:", errorText);
      
      return {
        status: "error",
        message: `Request failed with status ${response.status}`,
      };
    }

    const data = await response.json();
    console.log("Suspend response:", data);

    return {
      status: "success",
      message: data.responseMessage || "Seller suspended successfully!",
    };
  } catch (error) {
    console.error("An error occurred during suspension:", error);
    return {
      status: "error",
      message: "An unexpected error occurred during suspension.",
    };
  }
};

export const handleDelete = async (phone_number) => {
  try {
    const apiRoot = process.env.API_ROOT;
    const url = `${apiRoot}/seller/${phone_number}`;
    
    const headers = generateHeader(true);

    const response = await fetch(url, {
      method: "DELETE",
      headers,
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("HTTP error:", response.status, response.statusText);
      const errorText = await response.text();
      console.error("Error response:", errorText);
      
      return {
        status: "error",
        message: `Request failed with status ${response.status}`,
      };
    }

    const data = await response.json();
    console.log("Delete response:", data);

    return {
      status: "success",
      message: data.responseMessage || "Seller deleted successfully!",
    };
  } catch (error) {
    console.error("An error occurred during deletion:", error);
    return {
      status: "error",
      message: "An unexpected error occurred during deletion.",
    };
  }
};

export const updateAdminStatus = async (phone_number, status, reason, action = null) => {
  try {
    const apiRoot = process.env.API_ROOT;
    let url = `${apiRoot}/admin/${phone_number}/status`;
    
    // If it's a suspend action, use a different endpoint
    if (action === 'suspend') {
      url = `${apiRoot}/admin/${phone_number}/suspend`;
    }

    const headers = generateHeader(true);

    const body = { 
      active: status,
      reason: reason || "No reason provided",
      ...(action === 'suspend' && { suspended_at: new Date().toISOString() })
    };

    const response = await fetch(url, {
      method: "PUT",
      headers,
      body: JSON.stringify(body),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("HTTP error:", response.status, response.statusText);
      const errorText = await response.text();
      console.error("Error response:", errorText);
      
      return {
        status: "error",
        message: `Request failed with status ${response.status}`,
      };
    }

    const data = await response.json();
    console.log("Admin status update response:", data);

    return {
      status: "success",
      message: data.responseMessage || "Admin status updated successfully!",
    };
  } catch (error) {
    console.error("An error occurred during admin status update:", error);
    return {
      status: "error",
      message: "An unexpected error occurred during admin status update.",
    };
  }
};