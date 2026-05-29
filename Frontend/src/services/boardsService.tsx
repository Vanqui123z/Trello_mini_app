import { withGlobalLoading } from "./withGlobalLoading";

export const API_URL = `${import.meta.env.VITE_API_URL}/boards`;

class BoardsService {
  private getAuthHeaders() {
    const token = localStorage.getItem("token");
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  }

  async create(name: string, description: string, invites: any) {
    return withGlobalLoading(async () => {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ name, description, invites }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to create board");
      }

      // Backend create returns a different shape than getAll.
      // To keep UI consistent, we re-fetch and return the same shape as getAll.
      await res.json().catch(() => undefined);

      return this.getAll();
    });
  }

  async getAll() {
    return withGlobalLoading(async () => {
      const res = await fetch(API_URL, {
        method: "GET",
        headers: this.getAuthHeaders(),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to get boards");
      }

      return res.json();
    });
  }

  async getById(boardId: string) {
    return withGlobalLoading(async () => {
      const res = await fetch(`${API_URL}/${boardId}`, {
        method: "GET",
        headers: this.getAuthHeaders(),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to get board by id");
      }

      return res.json();
    });
  }

  async update(boardId: string, data: any) {
    return withGlobalLoading(async () => {
      const res = await fetch(`${API_URL}/${boardId}`, {
        method: "PUT",
        headers: this.getAuthHeaders(),
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to update board");
      }

      return res.json();
    });
  }

  async delete(boardId: string) {
    return withGlobalLoading(async () => {
      const res = await fetch(`${API_URL}/${boardId}`, {
        method: "DELETE",
        headers: this.getAuthHeaders(),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to delete board");
      }

      return res.json();
    });
  }
  async getBoardMembers(boardId: string) {
    return withGlobalLoading(async () => {
      const res = await fetch(`${API_URL}/${boardId}/members`, {
        method: "GET",
        headers: this.getAuthHeaders(),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to get board members");
      }
      return res.json();
    });
  }
}

export default new BoardsService();
