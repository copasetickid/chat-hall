class CreateMessages < ActiveRecord::Migration[8.0]
  def change
    create_table :messages do |t|
      t.text :body

      t.timestamps
    end

    add_index :messages, :created_at
  end
end
