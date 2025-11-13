class Message < ApplicationRecord
  before_validation :normalize_body

  validates :body, length: { minimum: 1,
                             too_short: "Must be at least 1 character ",
                             maximum: 1000,
                             too_long: "must be at most %{count} characters" }

  private
  def normalize_body
    self.body = body&.strip
  end
end
