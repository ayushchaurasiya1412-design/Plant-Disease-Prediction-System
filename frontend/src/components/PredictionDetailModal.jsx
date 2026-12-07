import React, { useState } from 'react';
import { X, Info } from 'lucide-react';

/**
 * Modal to show full prediction details for a history record.
 * Props:
 *   record: object | null – the prediction record (fields: image_url, predicted_disease, confidence_score, description, symptoms, prevention, is_healthy)
 *   onClose: () => void – callback to close the modal
 */
export default function PredictionDetailModal({ record, onClose }) {
  if (!record) return null;
  const {
    image_url,
    predicted_disease,
    confidence_score,
    description,
    symptoms = [],
    prevention = [],
    is_healthy,
  } = record;

  return (
    <div
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative animate-in fade-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        {/* Image */}
        <div className="flex justify-center">
          <img
            src={image_url}
            alt="Leaf full view"
            className="max-w-full max-h-[300px] rounded-xl border border-gray-200"
          />
        </div>
        {/* Details */}
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-gray-900">
            {predicted_disease || 'Unknown'}
          </h3>
          <p className="text-sm text-gray-600">
            Confidence: <span className="font-medium">{confidence_score}%</span>
            {' '}·{' '}
            {is_healthy ? 'Healthy' : 'Diseased'}
          </p>
          {description && (
            <p className="text-sm text-gray-700">{description}</p>
          )}
          {symptoms.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-800">Symptoms</h4>
              <ul className="list-disc list-inside text-sm text-gray-600">
                {symptoms.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          )}
          {prevention.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-800">Prevention / Treatment</h4>
              <ul className="list-disc list-inside text-sm text-gray-600">
                {prevention.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
