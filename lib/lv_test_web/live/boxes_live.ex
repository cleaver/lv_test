defmodule LvTestWeb.BoxesLive do
  use LvTestWeb, :live_view

  @colors [
    "bg-red-500",
    "bg-blue-500",
    "bg-green-500",
    "bg-yellow-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-indigo-500",
    "bg-teal-500",
    "bg-orange-500",
    "bg-cyan-500"
  ]

  def mount(_params, _session, socket) do
    boxes = generate_boxes()

    {:ok,
     socket
     |> assign(:boxes, boxes)
     |> assign(:status, "Drag a box to see coordinates")}
  end

  def handle_event("dragstart", %{"id" => id}, socket) do
    box = Enum.find(socket.assigns.boxes, &(&1.id == id))

    {:noreply,
     socket
     |> assign(:dragged_box, box)
     |> assign(:status, "Dragging #{box.id} from (#{box.original_x}, #{box.original_y})")}
  end

  def handle_event("drop", %{"id" => id, "x" => x, "y" => y}, socket) do
    box = Enum.find(socket.assigns.boxes, &(&1.id == id))
    original_x = box.original_x
    original_y = box.original_y

    # Update the box position
    updated_boxes =
      Enum.map(socket.assigns.boxes, fn box ->
        if box.id == id do
          %{box | x: String.to_integer(x), y: String.to_integer(y)}
        else
          box
        end
      end)

    status = "#{id} moved from (#{original_x}, #{original_y}) to (#{x}, #{y})"

    {:noreply,
     socket
     |> assign(:boxes, updated_boxes)
     |> assign(:status, status)}
  end

  defp generate_boxes do
    Enum.map(1..10, fn i ->
      %{
        id: "box-#{i}",
        x: :rand.uniform(800 - 64),
        y: :rand.uniform(400 - 64),
        original_x: :rand.uniform(800 - 64),
        original_y: :rand.uniform(400 - 64),
        color: Enum.at(@colors, i - 1)
      }
    end)
  end
end
