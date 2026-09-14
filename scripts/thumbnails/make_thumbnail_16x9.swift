import Foundation
import CoreImage
import ImageIO

guard CommandLine.arguments.count == 3 else {
    fputs("Usage: make_thumbnail_16x9.swift INPUT OUTPUT\n", stderr)
    exit(2)
}

let inputURL = URL(fileURLWithPath: CommandLine.arguments[1])
let outputURL = URL(fileURLWithPath: CommandLine.arguments[2])
let targetWidth: CGFloat = 370
let targetHeight: CGFloat = 208

guard let source = CIImage(contentsOf: inputURL) else {
    fputs("Unable to read input image.\n", stderr)
    exit(1)
}

let sourceExtent = source.extent
let coverScale = max(targetWidth / sourceExtent.width, targetHeight / sourceExtent.height)
let coverWidth = sourceExtent.width * coverScale
let coverHeight = sourceExtent.height * coverScale
let background = source
    .transformed(by: CGAffineTransform(scaleX: coverScale, y: coverScale))
    .transformed(by: CGAffineTransform(
        translationX: (targetWidth - coverWidth) / 2,
        y: (targetHeight - coverHeight) / 2
    ))
    .clampedToExtent()
    .applyingFilter("CIGaussianBlur", parameters: ["inputRadius": 18])
    .cropped(to: CGRect(x: 0, y: 0, width: targetWidth, height: targetHeight))

// Keep the original artwork pixel-for-pixel intact; only the new side area is blurred.
let foreground = source.transformed(by: CGAffineTransform(
    translationX: (targetWidth - sourceExtent.width) / 2 - sourceExtent.origin.x,
    y: -sourceExtent.origin.y
))
let output = foreground.composited(over: background)

let context = CIContext()
do {
    try context.writePNGRepresentation(
        of: output,
        to: outputURL,
        format: .RGBA8,
        colorSpace: CGColorSpaceCreateDeviceRGB()
    )
} catch {
    fputs("Unable to write output: \(error)\n", stderr)
    exit(1)
}
