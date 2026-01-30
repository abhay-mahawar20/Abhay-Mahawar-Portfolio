#!/usr/bin/env python3
"""
Script to remove background from image using rembg library
"""

from rembg import remove
from PIL import Image
import os

def remove_background(input_path, output_path):
    """
    Remove background from image
    
    Args:
        input_path: Path to input image
        output_path: Path to save output image with transparent background
    """
    try:
        # Open input image
        input_image = Image.open(input_path)
        
        # Remove background
        output_image = remove(input_image)
        
        # Save output image with transparent background
        output_image.save(output_path)
        
        print(f"✓ Background removed successfully!")
        print(f"✓ Image saved to: {output_path}")
        
    except FileNotFoundError:
        print(f"✗ Error: Image file not found at {input_path}")
    except Exception as e:
        print(f"✗ Error: {str(e)}")

if __name__ == "__main__":
    # Get the directory of this script
    script_dir = os.path.dirname(os.path.abspath(__file__))
    
    # Define input and output paths
    input_image = os.path.join(script_dir, "img1.jpeg")
    output_image = os.path.join(script_dir, "img1_no_bg.png")
    
    print("🖼️ Background Removal Tool")
    print("-" * 40)
    
    # Check if input file exists
    if not os.path.exists(input_image):
        print(f"✗ Image not found: {input_image}")
        print(f"Please ensure img1.jpeg is in the same folder as this script")
    else:
        print(f"📁 Input: {input_image}")
        print(f"📁 Output: {output_image}")
        print("⏳ Processing... This may take a moment...")
        remove_background(input_image, output_image)
