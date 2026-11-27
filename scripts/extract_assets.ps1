Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Imaging;

public class AssetExtractor {
    public static void ExtractTransparent(string srcPath, string destPath, int x, int y, int width, int height, Color bgCol, int threshold, int feather) {
        using (var src = new Bitmap(srcPath)) {
            var rect = new Rectangle(x, y, width, height);
            using (var cropped = src.Clone(rect, PixelFormat.Format32bppArgb)) {
                for (int cy = 0; cy < cropped.Height; cy++) {
                    for (int cx = 0; cx < cropped.Width; cx++) {
                        Color c = cropped.GetPixel(cx, cy);
                        int diff = Math.Abs(c.R - bgCol.R) + Math.Abs(c.G - bgCol.G) + Math.Abs(c.B - bgCol.B);
                        if (diff < threshold) {
                            cropped.SetPixel(cx, cy, Color.FromArgb(0, c.R, c.G, c.B));
                        } else if (diff < threshold + feather) {
                            float alpha = (float)(diff - threshold) / feather;
                            int a = (int)(alpha * 255);
                            cropped.SetPixel(cx, cy, Color.FromArgb(a, c.R, c.G, c.B));
                        }
                    }
                }
                cropped.Save(destPath, ImageFormat.Png);
            }
        }
    }
}
'@

New-Item -ItemType Directory -Force -Path "public\assets\theme"

$bg = [System.Drawing.Color]::FromArgb(249, 232, 216)

# 1. Sanku Chakra Namam
Write-Output "Extracting sanku_chakra_namam..."
[AssetExtractor]::ExtractTransparent("public\assets\theme_pptx\image1.jpg", "public\assets\theme\sanku_chakra_namam.png", 280, 360, 592, 260, $bg, 35, 25)

# 2. Lotus Toran (top)
Write-Output "Extracting lotus_toran..."
[AssetExtractor]::ExtractTransparent("public\assets\theme_pptx\image1.jpg", "public\assets\theme\lotus_toran.png", 0, 0, 1152, 280, $bg, 35, 25)

# 3. Tirupati Temple Gopuram / Vimanam
Write-Output "Extracting tirupati_vimanam..."
[AssetExtractor]::ExtractTransparent("public\assets\theme_pptx\image1.jpg", "public\assets\theme\tirupati_vimanam.png", 80, 780, 992, 1180, $bg, 35, 25)

# 4. Left Pillar with Banana Leaves
Write-Output "Extracting pillar_left..."
[AssetExtractor]::ExtractTransparent("public\assets\theme_pptx\image1.jpg", "public\assets\theme\pillar_left.png", 0, 80, 340, 1860, $bg, 35, 25)

# 5. Right Pillar with Banana Leaves
Write-Output "Extracting pillar_right..."
[AssetExtractor]::ExtractTransparent("public\assets\theme_pptx\image1.jpg", "public\assets\theme\pillar_right.png", 812, 80, 340, 1860, $bg, 35, 25)

# 6. Bottom Urli & Lotuses
Write-Output "Extracting bottom_border..."
[AssetExtractor]::ExtractTransparent("public\assets\theme_pptx\image1.jpg", "public\assets\theme\bottom_border.png", 0, 1780, 1152, 268, $bg, 35, 25)

# 7. Divine Hands with Lotus (image2.jpg)
Write-Output "Extracting divine_hands..."
[AssetExtractor]::ExtractTransparent("public\assets\theme_pptx\image2.jpg", "public\assets\theme\divine_hands.png", 60, 900, 1030, 820, $bg, 35, 25)

# 8. Wedding Saptapadi Couple around Fire (image3.jpg)
Write-Output "Extracting wedding_saptapadi..."
[AssetExtractor]::ExtractTransparent("public\assets\theme_pptx\image3.jpg", "public\assets\theme\wedding_saptapadi.png", 260, 1050, 630, 920, $bg, 35, 25)

# 9. Brahma Mudi Knot with Feet (image4.jpg)
Write-Output "Extracting brahma_mudi..."
[AssetExtractor]::ExtractTransparent("public\assets\theme_pptx\image4.jpg", "public\assets\theme\brahma_mudi.png", 40, 960, 1070, 1000, $bg, 35, 25)

# 10. Seated Couple on Golden Swing (image5.jpg)
Write-Output "Extracting seated_couple..."
[AssetExtractor]::ExtractTransparent("public\assets\theme_pptx\image5.jpg", "public\assets\theme\seated_couple.png", 140, 1150, 870, 820, $bg, 35, 25)

# 11. Abhaya Mudra Lotus Hand (image7.jpg)
Write-Output "Extracting abhaya_lotus_hand..."
[AssetExtractor]::ExtractTransparent("public\assets\theme_pptx\image7.jpg", "public\assets\theme\abhaya_lotus_hand.png", 260, 1050, 630, 920, $bg, 35, 25)

Get-ChildItem "public\assets\theme" | Select-Object Name, Length
