import AppKit
import Foundation

guard CommandLine.arguments.count == 3 else {
    fputs("Usage: extend_thumbnail.swift input output\n", stderr)
    exit(2)
}

let inputURL = URL(fileURLWithPath: CommandLine.arguments[1])
let outputURL = URL(fileURLWithPath: CommandLine.arguments[2])

guard let source = NSImage(contentsOf: inputURL) else {
    fputs("Cannot open input image\n", stderr)
    exit(1)
}

let sourceSize = source.size
let outputHeight: CGFloat = 720
let outputWidth: CGFloat = 1280
let foregroundWidth = outputHeight * sourceSize.width / sourceSize.height
let foregroundRect = NSRect(
    x: (outputWidth - foregroundWidth) / 2,
    y: 0,
    width: foregroundWidth,
    height: outputHeight
)

guard let rep = NSBitmapImageRep(
    bitmapDataPlanes: nil,
    pixelsWide: Int(outputWidth),
    pixelsHigh: Int(outputHeight),
    bitsPerSample: 8,
    samplesPerPixel: 4,
    hasAlpha: true,
    isPlanar: false,
    colorSpaceName: .deviceRGB,
    bytesPerRow: 0,
    bitsPerPixel: 0
) else {
    fputs("Cannot create output image\n", stderr)
    exit(1)
}

guard let context = NSGraphicsContext(bitmapImageRep: rep) else {
    fputs("Cannot create drawing context\n", stderr)
    exit(1)
}

NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = context
context.imageInterpolation = .high

let leftWidth = foregroundRect.minX
let rightWidth = outputWidth - foregroundRect.maxX
let edgeSampleWidth = min(sourceSize.width * 0.05, 18)

// Extend only the existing outer-edge artwork.  The full original is then
// composited unchanged in the middle, so people, labels, and text never move
// or get regenerated.
let graphics = context.cgContext
graphics.saveGState()
graphics.translateBy(x: leftWidth, y: 0)
graphics.scaleBy(x: -1, y: 1)
source.draw(
    in: NSRect(x: 0, y: 0, width: leftWidth, height: outputHeight),
    from: NSRect(x: 0, y: 0, width: edgeSampleWidth, height: sourceSize.height),
    operation: .copy,
    fraction: 1.0
)
graphics.restoreGState()

graphics.saveGState()
graphics.translateBy(x: outputWidth, y: 0)
graphics.scaleBy(x: -1, y: 1)
source.draw(
    in: NSRect(x: 0, y: 0, width: rightWidth, height: outputHeight),
    from: NSRect(x: sourceSize.width - edgeSampleWidth, y: 0, width: edgeSampleWidth, height: sourceSize.height),
    operation: .copy,
    fraction: 1.0
)
graphics.restoreGState()
source.draw(
    in: foregroundRect,
    from: NSRect(origin: .zero, size: sourceSize),
    operation: .sourceOver,
    fraction: 1.0
)
NSGraphicsContext.restoreGraphicsState()

guard let png = rep.representation(using: .png, properties: [:]) else {
    fputs("Cannot encode output image\n", stderr)
    exit(1)
}

try png.write(to: outputURL)
