def text_to_binary(text):
    """Convert text to binary (8-bits per character)."""
    return ' '.join(format(ord(char), '08b') for char in text)

def binary_to_text(binary):
    """Convert binary (8-bits per character) to text."""
    try:
        chars = binary.split()
        return ''.join(chr(int(b, 2)) for b in chars)
    except ValueError:
        return "Error: ensure valid binary input (8-bits per character, space separated)."

if __name__ == "__main__":
    while True:
        print("\n=== Language Converter ↔ Binary ===")
        print("1. Text → Binary")
        print("2. Binary → Text")
        print("3. go out")
        pilihan = input("Select menu (1/2/3): ")

        if pilihan == "1":
            teks = input("Enter text: ")
            print("Binary:", text_to_binary(teks))
        elif pilihan == "2":
            biner = input("Enter binary (separate each 8 bit with a space): ")
            print("Teks:", binary_to_text(biner))
        elif pilihan == "3":
            print("Exit the program.")
            break
        else:
            print("Invalid selection.")
