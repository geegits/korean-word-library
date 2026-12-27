// Draws the picture iPhones and iPads show while the home screen app opens: swift art/opening.swift
// Each device needs its own exact size, in points, and how many pixels a point is. For a new device, add its size, run this again and add its line to src/page.html.
// iPads often take the upright picture when they're sideways, and stretch it. So devices that can open sideways get a plain one, which
// looks the same stretched, and src/core/opening.js shows the rabbit from the upright picture over it.
import AppKit
let phones = [(320, 568, 2), (375, 667, 2), (414, 736, 3), (375, 812, 3), (414, 896, 2), (414, 896, 3), (390, 844, 3), (393, 852, 3), (402, 874, 3), (420, 912, 3), (428, 926, 3), (430, 932, 3), (440, 956, 3), (466, 678, 3)]
let pads = [(626, 890, 3), (744, 1133, 2), (756, 1158, 2), (768, 1024, 2), (810, 1080, 2), (820, 1180, 2), (834, 1112, 2), (834, 1194, 2), (834, 1210, 2), (1024, 1366, 2), (1032, 1376, 2)]
let friend = NSImage(contentsOfFile: "art/themes/moon-friend.webp")!.cgImage(forProposedRect: nil, context: nil, hints: nil)!
let folder = "docs/opening"
try! FileManager.default.createDirectory(atPath: folder, withIntermediateDirectories: true)
let lavender = CGColor(srgbRed: 0xdc / 255, green: 0xdc / 255, blue: 1, alpha: 1) // the same as theme-color in src/page.html
func canvas(_ width: Int, _ height: Int) -> CGContext {
  let page = CGContext(data: nil, width: width, height: height, bitsPerComponent: 8, bytesPerRow: 0, space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
  page.setFillColor(lavender)
  page.fill(CGRect(x: 0, y: 0, width: width, height: height))
  return page
}
func save(_ page: CGContext, _ name: String) {
  let file = URL(fileURLWithPath: "\(folder)/\(name).png")
  try! NSBitmapImageRep(cgImage: page.makeImage()!).representation(using: .png, properties: [:])!.write(to: file)
}
for (w, h, scale) in pads + pads.map({ ($0.1, $0.0, $0.2) }) { save(canvas(w * scale, h * scale), "plain-\(w)x\(h)-\(scale)") }
for (w, h, scale) in phones + pads {
  let width = w * scale, height = h * scale, k = Double(scale) * min(Double(min(w, h)) / 390, 1.6)
  let page = canvas(width, height)
  page.interpolationQuality = .high
  let tall = 190 * k, wide = tall * Double(friend.width) / Double(friend.height), middle = Double(width) / 2, bottom = Double(height) / 2 - tall * 0.36
  page.draw(friend, in: CGRect(x: middle - wide / 2, y: bottom, width: wide, height: tall))
  NSGraphicsContext.current = NSGraphicsContext(cgContext: page, flipped: false)
  let base = NSFont.systemFont(ofSize: 30 * k, weight: .heavy)
  let name = NSAttributedString(string: "Miss Lee's Games", attributes: [.font: NSFont(descriptor: base.fontDescriptor.withDesign(.rounded)!, size: 30 * k)!, .foregroundColor: NSColor(srgbRed: 0.11, green: 0.09, blue: 0.15, alpha: 1)])
  name.draw(at: NSPoint(x: middle - name.size().width / 2, y: bottom - 58 * k))
  save(page, "\(w)x\(h)-\(scale)")
}
