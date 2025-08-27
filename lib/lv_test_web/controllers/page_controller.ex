defmodule LvTestWeb.PageController do
  use LvTestWeb, :controller

  def home(conn, _params) do
    render(conn, :home)
  end
end
