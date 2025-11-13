class MessagesController < ApplicationController
  skip_before_action :verify_authenticity_token
  def index
    messages = Message.all.order(created_at: :asc)
    render json: messages, status: :ok
  end

  def create
    @message = Message.new(message_params)
    if @message.save
      render json: { status: "Acknowledged" }, status: :created
    else
      render json: { errors: @message.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def message_params
    params.require(:message).permit(:body)
  end


end
