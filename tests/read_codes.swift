// Draws each QR code it's given, and prints what the Mac reads in them. Used by test_worksheets.py.
// Takes the codes as JSON, each a list of rows, with true for a black dot. Prints a list of text, as JSON.
import CoreImage
import Foundation

let codes = try! JSONSerialization.jsonObject(with: FileHandle.standardInput.readDataToEndOfFile()) as! [[[Bool]]]
let reader = CIDetector(ofType: CIDetectorTypeQRCode, context: nil, options: [CIDetectorAccuracy: CIDetectorAccuracyHigh])!
let read = codes.map { rows -> String in
    let dot = 4, edge = 4, size = (rows.count + edge * 2) * dot
    let page = CGContext(data: nil, width: size, height: size, bitsPerComponent: 8, bytesPerRow: 0,
                         space: CGColorSpaceCreateDeviceGray(), bitmapInfo: CGImageAlphaInfo.none.rawValue)!
    page.setFillColor(gray: 1, alpha: 1)
    page.fill(CGRect(x: 0, y: 0, width: size, height: size))
    page.setFillColor(gray: 0, alpha: 1)
    for (r, row) in rows.enumerated() {
        for (c, black) in row.enumerated() where black {
            page.fill(CGRect(x: (c + edge) * dot, y: size - (r + edge + 1) * dot, width: dot, height: dot))
        }
    }
    let found = reader.features(in: CIImage(cgImage: page.makeImage()!)) as! [CIQRCodeFeature]
    return found.first?.messageString ?? "nothing"
}
print(String(data: try! JSONSerialization.data(withJSONObject: read, options: .withoutEscapingSlashes), encoding: .utf8)!)
